import { HealthScores, RiskBreakdown, ProjectionData, YoungHeartIndex } from '../../types/calculation.types'
import { FullHealthData } from '../../types/health-data.types'
import { RISK_FACTOR_COLORS } from '../../constants/chart-colors.constants'
import { calculateSCORE2 } from './score2-calculator'
import { calculateHeartAge } from './heart-age-calculator'
import { calculateVesselAge } from './vessel-age-calculator'
import { calculateMetabolicAge } from './metabolic-age-calculator'
import { calculateInflammationScore } from './inflammation-calculator'
import { calculateLifestyleScore } from './lifestyle-score-calculator'
import { calculateRecoveryScore } from './recovery-score-calculator'
import { calculateCardiovascularScore } from './cardiovascular-score-calculator'
import { calculateMetabolicScore as calculateMetabolicScoreFn } from './metabolic-score-calculator'
import { generateProjections } from './projection-engine'
import { calculateYHI } from './yhi-calculator'

/**
 * Master calculation function
 * Computes all health scores, risk breakdown, and projections
 */

// Vietnamese labels for risk factors
const RISK_FACTOR_LABELS: Record<string, string> = {
	smoking: 'Hút thuốc',
	hypertension: 'Tăng huyết áp',
	highCholesterol: 'Mỡ máu cao',
	diabetes: 'Tiểu đường',
	obesity: 'Thừa cân/Béo phì',
	inactivity: 'Ít vận động',
	poorSleep: 'Ngủ kém',
	highSugar: 'Đường huyết cao',
	stress: 'Căng thẳng',
	poorDiet: 'Chế độ ăn kém',
	familyHistory: 'Tiền sử gia đình',
	heartAge: 'Tuổi tim mạch',
	vesselAge: 'Tuổi mạch máu',
	metabolicAge: 'Tuổi chuyển hóa'
}

function isHypertensive(systolicBP: number, diastolicBP: number): boolean {
	return systolicBP >= 140 || diastolicBP >= 90
}

function isHighCholesterol(ldl: number): boolean {
	return ldl >= 4.1
}

function isDiabetic(glucose: number, hba1c: number): boolean {
	return glucose >= 7.0 || hba1c >= 6.5
}

function isObese(weight: number, height: number, waist: number, sex: 'male' | 'female'): boolean {
	const bmi = weight / Math.pow(height / 100, 2)
	const waistThreshold = sex === 'male' ? 90 : 80
	return bmi >= 25 || waist >= waistThreshold
}

function isInactive(exerciseFrequency: string): boolean {
	return exerciseFrequency === 'none' || exerciseFrequency === '1-2'
}

function hasPoorSleep(sleepHours: number): boolean {
	return sleepHours < 6 || sleepHours > 9
}

function hasHighSugar(glucose: number, hba1c: number): boolean {
	return glucose >= 5.6 || hba1c >= 5.7
}

function hasHighStress(stressLevel: number): boolean {
	return stressLevel >= 4
}

function hasPoorDiet(saltIntake: string, fruitVegServings: number, processedFoodFrequency: string): boolean {
	return saltIntake === 'high' || fruitVegServings < 3 || processedFoodFrequency === 'frequent' || processedFoodFrequency === 'daily'
}

function calculateRiskBreakdown(
	data: FullHealthData,
	healthScores: HealthScores,
	__score2Result: { tenYearRisk: number }
): RiskBreakdown {
	const { demographics, vitals, labs, lifestyle, diet } = data

	const breakdown: RiskBreakdown = {}

	// Smoking
	const smokingImpact = lifestyle.smokingStatus === 'current' ? 10 : lifestyle.smokingStatus === 'former' ? 5 : 0
	breakdown.smoking = {
		value: lifestyle.smokingStatus === 'current' ? 1 : 0,
		impact: smokingImpact,
		label: RISK_FACTOR_LABELS.smoking,
		color: RISK_FACTOR_COLORS.smoking
	}

	// Hypertension
	const isHBP = isHypertensive(vitals.systolicBP, vitals.diastolicBP)
	breakdown.hypertension = {
		value: vitals.systolicBP,
		impact: isHBP ? 9 : Math.max(0, (vitals.systolicBP - 120) / 20),
		label: RISK_FACTOR_LABELS.hypertension,
		color: RISK_FACTOR_COLORS.highBP
	}

	// High Cholesterol
	const isHighChol = isHighCholesterol(labs.ldl)
	breakdown.highCholesterol = {
		value: labs.ldl,
		impact: isHighChol ? 8 : Math.max(0, (labs.ldl - 3.4) / 0.7),
		label: RISK_FACTOR_LABELS.highCholesterol,
		color: RISK_FACTOR_COLORS.highCholesterol
	}

	// Diabetes
	const isDiab = isDiabetic(labs.glucose, labs.hba1c)
	breakdown.diabetes = {
		value: labs.hba1c,
		impact: isDiab ? 10 : (hasHighSugar(labs.glucose, labs.hba1c) ? 6 : 0),
		label: RISK_FACTOR_LABELS.diabetes,
		color: RISK_FACTOR_COLORS.highSugar
	}

	// Obesity
	const isOb = isObese(demographics.weight, demographics.height, demographics.waist, demographics.sex)
	breakdown.obesity = {
		value: demographics.weight / Math.pow(demographics.height / 100, 2),
		impact: isOb ? 7 : 3,
		label: RISK_FACTOR_LABELS.obesity,
		color: RISK_FACTOR_COLORS.obesity
	}

	// Inactivity
	const isInactiveResult = isInactive(lifestyle.exerciseFrequency)
	breakdown.inactivity = {
		value: isInactiveResult ? 1 : 0,
		impact: isInactiveResult ? 5 : 0,
		label: RISK_FACTOR_LABELS.inactivity,
		color: RISK_FACTOR_COLORS.inactivity
	}

	// Poor Sleep
	const poorSleep = hasPoorSleep(lifestyle.sleepHours)
	breakdown.poorSleep = {
		value: lifestyle.sleepHours,
		impact: poorSleep ? 4 : 0,
		label: RISK_FACTOR_LABELS.poorSleep,
		color: RISK_FACTOR_COLORS.poorSleep
	}

	// High Sugar
	const highSugar = hasHighSugar(labs.glucose, labs.hba1c)
	breakdown.highSugar = {
		value: labs.glucose,
		impact: highSugar && !isDiab ? 5 : 0,
		label: RISK_FACTOR_LABELS.highSugar,
		color: RISK_FACTOR_COLORS.highSugar
	}

	// Stress
	const highStress = hasHighStress(lifestyle.stressLevel)
	breakdown.stress = {
		value: lifestyle.stressLevel,
		impact: highStress ? 4 : 2,
		label: RISK_FACTOR_LABELS.stress,
		color: RISK_FACTOR_COLORS.stress
	}

	// Poor Diet
	const poorDiet = hasPoorDiet(diet.saltIntake, diet.fruitVegServings, diet.processedFoodFrequency)
	breakdown.poorDiet = {
		value: poorDiet ? 1 : 0,
		impact: poorDiet ? 6 : 2,
		label: RISK_FACTOR_LABELS.poorDiet,
		color: RISK_FACTOR_COLORS.poorDiet
	}

	// Family History
	breakdown.familyHistory = {
		value: data.familyHistory.prematureCVD ? 1 : 0,
		impact: data.familyHistory.prematureCVD ? 7 : 0,
		label: RISK_FACTOR_LABELS.familyHistory,
		color: RISK_FACTOR_COLORS.familyHistory
	}

	// Age deltas
	const heartAgeDelta = Math.max(0, healthScores.heartAge - demographics.age)
	breakdown.heartAge = {
		value: healthScores.heartAge,
		impact: Math.min(10, heartAgeDelta / 2),
		label: RISK_FACTOR_LABELS.heartAge,
		color: RISK_FACTOR_COLORS.heart
	}

	const vesselAgeDelta = Math.max(0, healthScores.vesselAge - demographics.age)
	breakdown.vesselAge = {
		value: healthScores.vesselAge,
		impact: Math.min(10, vesselAgeDelta / 2),
		label: RISK_FACTOR_LABELS.vesselAge,
		color: RISK_FACTOR_COLORS.vessel
	}

	const metabolicAgeDelta = Math.max(0, healthScores.metabolicAge - demographics.age)
	breakdown.metabolicAge = {
		value: healthScores.metabolicAge,
		impact: Math.min(10, metabolicAgeDelta / 2),
		label: RISK_FACTOR_LABELS.metabolicAge,
		color: RISK_FACTOR_COLORS.metabolic
	}

	return breakdown
}

function findDominantRisk(breakdown: RiskBreakdown): string {
	let maxImpact = 0
	let dominantRisk = 'smoking' // default

	Object.entries(breakdown).forEach(([key, value]) => {
		if (value.impact > maxImpact) {
			maxImpact = value.impact
			dominantRisk = key
		}
	})

	return dominantRisk
}

export interface CalculationResults {
	/** Which engine was used based on age */
	engine: 'yhi' | 'score2' | 'score2op'
	healthScores: HealthScores
	score2Result: { tenYearRisk: number; riskCategory: 'low' | 'moderate' | 'high' | 'veryHigh'; isProjected: boolean }
	/** Young Heart Index — only for age <40 */
	yhi?: YoungHeartIndex
	riskBreakdown: RiskBreakdown
	projectionData: ProjectionData
	dominantRisk: string
}

export function calculateAll(data: FullHealthData): CalculationResults {
	const { demographics, vitals, labs, lifestyle, diet } = data

	// Calculate SCORE2 risk (ESC 2021 competing risk model)
	// For age <40: calculated at age 40 (projected), marked as isProjected
	const hasDiabetes = isDiabetic(labs.glucose, labs.hba1c)
	const score2Result = calculateSCORE2({
		age: demographics.age,
		sex: demographics.sex,
		smokingStatus: lifestyle.smokingStatus,
		systolicBP: vitals.systolicBP,
		totalCholesterol: labs.totalCholesterol,
		hdlCholesterol: labs.hdl,
		diabetes: hasDiabetes
	})

	// 3-tier engine selection: <40 → YHI, 40-69 → SCORE2, ≥70 → SCORE2-OP
	const engine: 'yhi' | 'score2' | 'score2op' = demographics.age < 40 ? 'yhi' : demographics.age < 70 ? 'score2' : 'score2op'

	// Young Heart Index (age <40 only)
	let yhi: import('../../types/calculation.types').YoungHeartIndex | undefined
	if (engine === 'yhi') {
		yhi = calculateYHI(data, {
			tenYearRisk: score2Result.tenYearRisk,
			riskCategory: score2Result.riskCategory,
		})
	}

	// Calculate ages
	const heartAge = calculateHeartAge({
		chronologicalAge: demographics.age,
		sex: demographics.sex,
		smokingStatus: lifestyle.smokingStatus,
		systolicBP: vitals.systolicBP,
		totalCholesterol: labs.totalCholesterol,
		hdl: labs.hdl,
		hba1c: labs.hba1c
	})

	const vesselAge = calculateVesselAge({
		chronologicalAge: demographics.age,
		smokingStatus: lifestyle.smokingStatus,
		ldl: labs.ldl,
		systolicBP: vitals.systolicBP,
		hba1c: labs.hba1c
	})

	const metabolicAge = calculateMetabolicAge({
		chronologicalAge: demographics.age,
		sex: demographics.sex,
		waist: demographics.waist,
		ldl: labs.ldl,
		hdl: labs.hdl,
		systolicBP: vitals.systolicBP,
		diastolicBP: vitals.diastolicBP,
		glucose: labs.glucose,
		hba1c: labs.hba1c
	})

	// Calculate scores
	const inflammationScore = calculateInflammationScore({
		weight: demographics.weight,
		height: demographics.height,
		smokingStatus: lifestyle.smokingStatus,
		hba1c: labs.hba1c,
		sleepHours: lifestyle.sleepHours,
		stressLevel: lifestyle.stressLevel,
		exerciseFrequency: lifestyle.exerciseFrequency,
		processedFoodFrequency: diet.processedFoodFrequency
	})

	const lifestyleScore = calculateLifestyleScore({
		smokingStatus: lifestyle.smokingStatus,
		exerciseFrequency: lifestyle.exerciseFrequency,
		sleepHours: lifestyle.sleepHours,
		stressLevel: lifestyle.stressLevel,
		alcoholFrequency: lifestyle.alcoholFrequency,
		saltIntake: diet.saltIntake,
		fruitVegServings: diet.fruitVegServings,
		processedFoodFrequency: diet.processedFoodFrequency
	})

	const recoveryScore = calculateRecoveryScore({
		sleepHours: lifestyle.sleepHours,
		exerciseFrequency: lifestyle.exerciseFrequency,
		stressLevel: lifestyle.stressLevel,
		restingHR: vitals.restingHR
	})

	const cardiovascularScore = calculateCardiovascularScore({
		score2Result,
		chronologicalAge: demographics.age,
		heartAge,
		systolicBP: vitals.systolicBP,
		ldl: labs.ldl,
		smokingStatus: lifestyle.smokingStatus
	})

	const metabolicScore = calculateMetabolicScoreFn({
		weight: demographics.weight,
		height: demographics.height,
		waist: demographics.waist,
		sex: demographics.sex,
		glucose: labs.glucose,
		hba1c: labs.hba1c,
		hdl: labs.hdl
	})

	// Compile health scores
	const healthScores: HealthScores = {
		heartAge,
		vesselAge,
		metabolicAge,
		inflammationScore,
		cardiovascularScore,
		metabolicScore,
		lifestyleScore,
		recoveryScore
	}

	// Generate risk breakdown
	const riskBreakdown = calculateRiskBreakdown(data, healthScores, score2Result)

	// Generate projections
	const riskFactors = {
		smoking: lifestyle.smokingStatus === 'current',
		hypertension: isHypertensive(vitals.systolicBP, vitals.diastolicBP),
		highCholesterol: isHighCholesterol(labs.ldl),
		diabetes: isDiabetic(labs.glucose, labs.hba1c),
		obesity: isObese(demographics.weight, demographics.height, demographics.waist, demographics.sex),
		inactivity: isInactive(lifestyle.exerciseFrequency)
	}

	const projectionData = generateProjections({
		currentAge: demographics.age,
		currentRisk: score2Result.tenYearRisk,
		riskFactors
	})

	// Find dominant risk
	const dominantRisk = findDominantRisk(riskBreakdown)

	return {
		engine,
		healthScores,
		score2Result,
		yhi,
		riskBreakdown,
		projectionData,
		dominantRisk
	}
}
