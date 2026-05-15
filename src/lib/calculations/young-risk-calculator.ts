/**
 * Young Person Cardiovascular Risk Calculator (age <40)
 *
 * ESC 2021: For adults <40, use risk factor counting + severity assessment,
 * NOT absolute risk prediction (SCORE2 is validated 40-89 only).
 *
 * Risk factors assessed (weighted by evidence strength):
 * 1. Smoking — biggest modifiable risk (contribution up to 25)
 * 2. Blood pressure — hypertension accelerates vascular aging (up to 20)
 * 3. Lipid profile — dyslipidemia drives early atherosclerosis (up to 20)
 * 4. Glucose/metabolic — prediabetes/diabetes (up to 15)
 * 5. Obesity — waist circumference + BMI (up to 10)
 * 6. Family history — premature CVD in first-degree relatives (up to 10)
 *
 * Also outputs:
 * - Projected SCORE2 at age 40 (if risk factors unchanged)
 * - Risk level classification
 */

import type { YoungRiskResult, YoungRiskFactor } from '../../types/calculation.types'
import type { FullHealthData } from '../../types/health-data.types'

interface YoungRiskInput {
	demographics: FullHealthData['demographics']
	vitals: FullHealthData['vitals']
	labs: FullHealthData['labs']
	lifestyle: FullHealthData['lifestyle']
	familyHistory: FullHealthData['familyHistory']
}

function assessSmoking(status: string): YoungRiskFactor {
	if (status === 'current') {
		return { key: 'smoking', label: 'Hút thuốc', active: true, severity: 'high', contribution: 25 }
	}
	if (status === 'former') {
		return { key: 'smoking', label: 'Hút thuốc (đã bỏ)', active: true, severity: 'mild', contribution: 8 }
	}
	return { key: 'smoking', label: 'Hút thuốc', active: false, severity: 'none', contribution: 0 }
}

function assessBP(systolicBP: number, diastolicBP: number): YoungRiskFactor {
	if (systolicBP >= 160 || diastolicBP >= 100) {
		return { key: 'bp', label: 'Huyết áp', active: true, severity: 'high', contribution: 20 }
	}
	if (systolicBP >= 140 || diastolicBP >= 90) {
		return { key: 'bp', label: 'Huyết áp', active: true, severity: 'moderate', contribution: 15 }
	}
	if (systolicBP >= 130 || diastolicBP >= 85) {
		return { key: 'bp', label: 'Huyết áp', active: true, severity: 'mild', contribution: 8 }
	}
	return { key: 'bp', label: 'Huyết áp', active: false, severity: 'none', contribution: 0 }
}

function assessLipids(ldl: number, hdl: number, totalChol: number): YoungRiskFactor {
	const nonHDL = totalChol - hdl
	// ESC 2021: for young people, non-HDL >4.0 or LDL >3.4 is concerning
	if (ldl >= 4.9 || nonHDL >= 5.7) {
		return { key: 'lipids', label: 'Mỡ máu', active: true, severity: 'high', contribution: 20 }
	}
	if (ldl >= 4.1 || nonHDL >= 4.9) {
		return { key: 'lipids', label: 'Mỡ máu', active: true, severity: 'moderate', contribution: 14 }
	}
	if (ldl >= 3.4 || nonHDL >= 4.1 || hdl < 1.0) {
		return { key: 'lipids', label: 'Mỡ máu', active: true, severity: 'mild', contribution: 7 }
	}
	return { key: 'lipids', label: 'Mỡ máu', active: false, severity: 'none', contribution: 0 }
}

function assessGlucose(glucose: number, hba1c: number): YoungRiskFactor {
	if (hba1c >= 6.5 || glucose >= 7.0) {
		return { key: 'glucose', label: 'Đường huyết', active: true, severity: 'high', contribution: 15 }
	}
	if (hba1c >= 5.7 || glucose >= 5.6) {
		return { key: 'glucose', label: 'Đường huyết', active: true, severity: 'mild', contribution: 7 }
	}
	return { key: 'glucose', label: 'Đường huyết', active: false, severity: 'none', contribution: 0 }
}

function assessObesity(weight: number, height: number, waist: number, sex: 'male' | 'female'): YoungRiskFactor {
	const bmi = weight / Math.pow(height / 100, 2)
	const waistThreshold = sex === 'male' ? 90 : 80

	if (bmi >= 30 || waist >= waistThreshold + 10) {
		return { key: 'obesity', label: 'Cân nặng/Vòng eo', active: true, severity: 'moderate', contribution: 10 }
	}
	if (bmi >= 25 || waist >= waistThreshold) {
		return { key: 'obesity', label: 'Cân nặng/Vòng eo', active: true, severity: 'mild', contribution: 5 }
	}
	return { key: 'obesity', label: 'Cân nặng/Vòng eo', active: false, severity: 'none', contribution: 0 }
}

function assessFamilyHistory(familyHistory: { prematureCVD: boolean; affectedRelatives: number }): YoungRiskFactor {
	if (familyHistory.prematureCVD && familyHistory.affectedRelatives >= 2) {
		return { key: 'family', label: 'Tiền sử gia đình', active: true, severity: 'moderate', contribution: 10 }
	}
	if (familyHistory.prematureCVD) {
		return { key: 'family', label: 'Tiền sử gia đình', active: true, severity: 'mild', contribution: 6 }
	}
	return { key: 'family', label: 'Tiền sử gia đình', active: false, severity: 'none', contribution: 0 }
}

export function calculateYoungRisk(input: YoungRiskInput): YoungRiskResult {
	const factors: YoungRiskFactor[] = [
		assessSmoking(input.lifestyle.smokingStatus),
		assessBP(input.vitals.systolicBP, input.vitals.diastolicBP),
		assessLipids(input.labs.ldl, input.labs.hdl, input.labs.totalCholesterol),
		assessGlucose(input.labs.glucose, input.labs.hba1c),
		assessObesity(input.demographics.weight, input.demographics.height, input.demographics.waist, input.demographics.sex),
		assessFamilyHistory(input.familyHistory),
	]

	const totalScore = factors.reduce((sum, f) => sum + f.contribution, 0)
	const activeCount = factors.filter(f => f.active).length

	// Classification based on risk factor count + total score
	let riskLevel: YoungRiskResult['riskLevel']
	if (activeCount === 0) {
		riskLevel = 'low'
	} else if (activeCount <= 1 && totalScore <= 10) {
		riskLevel = 'low'
	} else if (activeCount <= 2 && totalScore <= 20) {
		riskLevel = 'attention'
	} else if (activeCount <= 3 && totalScore <= 40) {
		riskLevel = 'elevated'
	} else {
		riskLevel = 'high'
	}

	// Projected SCORE2 at age 40 — calculated by score2-calculator (which clamps to 40)
	// This will be filled in by calculate-all.ts
	const projectedRiskAt40 = {
		tenYearRisk: 0,
		riskCategory: 'low' as const,
		isProjected: true,
	}

	return {
		riskScore: Math.min(100, totalScore),
		riskLevel,
		activeFactorCount: activeCount,
		factors,
		projectedRiskAt40,
	}
}
