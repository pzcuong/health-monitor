/**
 * Young Heart Index (YHI) Calculator
 * Composite health index for adults under 40.
 *
 * 5 pillars combined with evidence-based weights:
 * - Metabolic Health: 25%
 * - Lifestyle Burden: 25%
 * - Cardiovascular Fitness: 20%
 * - Early Atherosclerosis Risk: 20%
 * - Recovery & Nervous System: 10%
 *
 * Also predicts health milestones based on current trajectory.
 */

import type { YoungHeartIndex, HealthMilestone } from '../../types/calculation.types'
import type { FullHealthData } from '../../types/health-data.types'
import { calculateMetabolicPillar } from './yhi-metabolic'
import { calculateLifestylePillar } from './yhi-lifestyle'
import { calculateFitnessPillar } from './yhi-fitness'
import { calculateAtherosclerosisPillar } from './yhi-atherosclerosis'
import { calculateRecoveryPillar } from './yhi-recovery'

const PILLAR_WEIGHTS = {
	metabolic: 0.25,
	lifestyle: 0.25,
	fitness: 0.20,
	atherosclerosis: 0.20,
	recovery: 0.10,
} as const

function predictMilestones(data: FullHealthData, pillarScores: Record<string, number>): HealthMilestone[] {
	const milestones: HealthMilestone[] = []
	const age = data.demographics.age
	const { labs, vitals, demographics, lifestyle } = data
	const bmi = demographics.weight / Math.pow(demographics.height / 100, 2)

	// Metabolic syndrome prediction
	// Triggers: waist/height > 0.5, TG > 1.7, glucose > 5.6, BP > 130, HDL low
	const metabolicRisk = pillarScores.metabolic
	if (metabolicRisk < 60) {
		const yearsToSyndrome = Math.max(2, Math.round((100 - metabolicRisk) / 8))
		milestones.push({
			age: age + yearsToSyndrome,
			condition: 'Hội chứng chuyển hóa',
			confidence: metabolicRisk < 40 ? 'high' : 'moderate',
			preventable: true,
		})
	}

	// Hypertension prediction
	if (vitals.systolicBP >= 120) {
		const yearsToHTN = Math.max(3, Math.round((140 - vitals.systolicBP) / 2))
		milestones.push({
			age: age + yearsToHTN,
			condition: 'Tăng huyết áp',
			confidence: vitals.systolicBP >= 130 ? 'high' : 'moderate',
			preventable: true,
		})
	}

	// Dyslipidemia progression
	if (labs.ldl >= 3.4) {
		const yearsToSevere = Math.max(3, Math.round((4.9 - labs.ldl) / 0.3))
		milestones.push({
			age: age + yearsToSevere,
			condition: 'Rối loạn lipid máu nặng',
			confidence: labs.ldl >= 4.1 ? 'high' : 'moderate',
			preventable: true,
		})
	}

	// Prediabetes/diabetes prediction
	if (labs.hba1c >= 5.4) {
		const yearsToDiabetes = Math.max(2, Math.round((6.5 - labs.hba1c) / 0.15))
		milestones.push({
			age: age + yearsToDiabetes,
			condition: 'Tiền đái tháo đường / Đái tháo đường',
			confidence: labs.hba1c >= 5.7 ? 'high' : 'moderate',
			preventable: true,
		})
	}

	// Obesity progression
	if (bmi >= 25) {
		const yearsToObese = Math.max(2, Math.round((30 - bmi) / 0.8))
		milestones.push({
			age: age + yearsToObese,
			condition: 'Béo phì',
			confidence: bmi >= 28 ? 'high' : 'moderate',
			preventable: true,
		})
	}

	// High ASCVD risk (based on projected SCORE2)
	if (pillarScores.atherosclerosis < 50 || (lifestyle.smokingStatus === 'current' && labs.ldl >= 3.4)) {
		milestones.push({
			age: Math.max(age + 10, 50),
			condition: 'Nguy cơ tim mạch cao (ASCVD)',
			confidence: 'moderate',
			preventable: true,
		})
	}

	// Burnout (lifestyle + stress + recovery)
	if (pillarScores.recovery < 50 && pillarScores.lifestyle < 50) {
		const yearsToBurnout = Math.max(1, Math.round((100 - pillarScores.recovery) / 15))
		milestones.push({
			age: age + yearsToBurnout,
			condition: 'Burnout / Suy nhược',
			confidence: 'moderate',
			preventable: true,
		})
	}

	// Sort by age
	milestones.sort((a, b) => a.age - b.age)
	return milestones
}

export function calculateYHI(data: FullHealthData, projectedScore2: { tenYearRisk: number; riskCategory: 'low' | 'moderate' | 'high' | 'veryHigh' }): YoungHeartIndex {
	const { demographics, vitals, labs, lifestyle } = data
	const bmi = demographics.weight / Math.pow(demographics.height / 100, 2)

	// Calculate each pillar
	const metabolic = calculateMetabolicPillar({
		weight: demographics.weight,
		height: demographics.height,
		waist: demographics.waist,
		sex: demographics.sex,
		systolicBP: vitals.systolicBP,
		diastolicBP: vitals.diastolicBP,
		glucose: labs.glucose,
		hba1c: labs.hba1c,
		triglycerides: labs.triglycerides,
		hdl: labs.hdl,
	})

	const lifestylePillar = calculateLifestylePillar({
		smokingStatus: lifestyle.smokingStatus,
		packYears: lifestyle.packYears,
		sleepHours: lifestyle.sleepHours,
		sedentaryHours: lifestyle.sedentaryHours,
		alcoholFrequency: lifestyle.alcoholFrequency,
		exerciseFrequency: lifestyle.exerciseFrequency,
		stressLevel: lifestyle.stressLevel,
	})

	const fitness = calculateFitnessPillar({
		restingHR: vitals.restingHR,
		exerciseFrequency: lifestyle.exerciseFrequency,
		exerciseType: lifestyle.exerciseType,
		age: demographics.age,
		sex: demographics.sex,
		systolicBP: vitals.systolicBP,
		bmi,
	})

	const atherosclerosis = calculateAtherosclerosisPillar({
		ldl: labs.ldl,
		hdl: labs.hdl,
		totalCholesterol: labs.totalCholesterol,
		familyHistory: data.familyHistory,
	})

	const recovery = calculateRecoveryPillar({
		sleepHours: lifestyle.sleepHours,
		restingHR: vitals.restingHR,
		stressLevel: lifestyle.stressLevel,
		exerciseFrequency: lifestyle.exerciseFrequency,
		sedentaryHours: lifestyle.sedentaryHours,
	})

	const pillars = [metabolic, lifestylePillar, fitness, atherosclerosis, recovery]

	// Weighted composite score
	const totalScore = Math.round(
		metabolic.score * PILLAR_WEIGHTS.metabolic +
		lifestylePillar.score * PILLAR_WEIGHTS.lifestyle +
		fitness.score * PILLAR_WEIGHTS.fitness +
		atherosclerosis.score * PILLAR_WEIGHTS.atherosclerosis +
		recovery.score * PILLAR_WEIGHTS.recovery
	)

	let status: YoungHeartIndex['status']
	if (totalScore >= 80) status = 'excellent'
	else if (totalScore >= 65) status = 'good'
	else if (totalScore >= 45) status = 'moderate'
	else if (totalScore >= 25) status = 'poor'
	else status = 'critical'

	// Predict milestones
	const pillarMap: Record<string, number> = {
		metabolic: metabolic.score,
		lifestyle: lifestylePillar.score,
		fitness: fitness.score,
		atherosclerosis: atherosclerosis.score,
		recovery: recovery.score,
	}
	const milestones = predictMilestones(data, pillarMap)

	return {
		totalScore,
		status,
		pillars,
		projectedRiskAt40: {
			tenYearRisk: projectedScore2.tenYearRisk,
			riskCategory: projectedScore2.riskCategory,
			isProjected: true,
		},
		milestones,
	}
}
