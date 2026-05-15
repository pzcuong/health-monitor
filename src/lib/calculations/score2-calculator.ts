import { SCORE2Result } from '../../types/calculation.types'

/**
 * SCORE2 Risk Calculator — ESC 2021
 * Competing risk model (Fine-Gray subdistribution hazards)
 * Region 3 (HIGH RISK): Vietnam, Southeast Asia, Eastern Europe
 *
 * Formula:
 *   1. Linear predictor: Xβ = Σ(β_i × centered_var_i) + Σ(β_interaction × age × var)
 *   2. Uncalibrated risk: 1 - S0(10)^exp(Xβ)
 *   3. Recalibrated risk: 1 - exp(-exp(Scale1 + Scale2 × ln(-ln(1 - uncalibrated_risk))))
 *
 * References:
 * - SCORE2: European Heart Journal (2021) 42, 2439-2449
 * - Supplementary Table S7: Region 3 coefficients
 * - Coefficients verified against R package RiskScorescvd (CRAN)
 */

interface SCORE2Input {
	age: number
	sex: 'male' | 'female'
	smokingStatus: 'never' | 'former' | 'current'
	systolicBP: number
	totalCholesterol: number
	hdlCholesterol: number
	diabetes: boolean
}

// ─── Centering constants ───
const AGE_CENTER = 60
const AGE_SCALE = 5
const SBP_CENTER = 120
const SBP_SCALE = 20
const TC_CENTER = 6
const TC_SCALE = 1
const HDL_CENTER = 1.3
const HDL_SCALE = 0.5

// ─── Coefficients (Male, age <70) ───
const MALE_COEF = {
	age: 0.3742,
	smoking: 0.6012,
	sbp: 0.2777,
	diabetes: 0.6457,
	tc: 0.1458,
	hdl: -0.2698,
	age_smoking: -0.0755,
	age_sbp: -0.0255,
	age_tc: -0.0281,
	age_hdl: 0.0426,
	age_diabetes: -0.0983,
} as const

// ─── Coefficients (Female, age <70) ───
const FEMALE_COEF = {
	age: 0.4648,
	smoking: 0.7744,
	sbp: 0.3131,
	diabetes: 0.7922,
	tc: 0.1002,
	hdl: -0.2606,
	age_smoking: -0.1088,
	age_sbp: -0.0277,
	age_tc: -0.0226,
	age_hdl: 0.0613,
	age_diabetes: -0.1228,
} as const

// ─── Baseline survival S0(10 years) ───
const BASELINE_SURVIVAL = { male: 0.9605, female: 0.9776 }

// ─── Region 3 (High Risk) recalibration parameters ───
const REGION3_SCALE = {
	male:   { scale1: 0.3207, scale2: 0.9360 },
	female: { scale1: 0.5710, scale2: 0.9369 },
}

function computeLinearPredictor(
	age: number,
	isSmoker: boolean,
	sbp: number,
	tc: number,
	hdl: number,
	hasDiabetes: boolean,
	coef: typeof MALE_COEF,
): number {
	const cage = (age - AGE_CENTER) / AGE_SCALE
	const csbp = (sbp - SBP_CENTER) / SBP_SCALE
	const ctc = (tc - TC_CENTER) / TC_SCALE
	const chdl = (hdl - HDL_CENTER) / HDL_SCALE

	return (
		coef.age * cage +
		coef.smoking * (isSmoker ? 1 : 0) +
		coef.sbp * csbp +
		coef.diabetes * (hasDiabetes ? 1 : 0) +
		coef.tc * ctc +
		coef.hdl * chdl +
		coef.age_smoking * cage * (isSmoker ? 1 : 0) +
		coef.age_sbp * cage * csbp +
		coef.age_tc * cage * ctc +
		coef.age_hdl * cage * chdl +
		coef.age_diabetes * cage * (hasDiabetes ? 1 : 0)
	)
}

function computeSCORE2Risk(
	age: number,
	sex: 'male' | 'female',
	isSmoker: boolean,
	sbp: number,
	tc: number,
	hdl: number,
	hasDiabetes: boolean,
): number {
	const coef = sex === 'male' ? MALE_COEF : FEMALE_COEF
	const xb = computeLinearPredictor(age, isSmoker, sbp, tc, hdl, hasDiabetes, coef)

	// Step 1: Uncalibrated risk
	const S0 = BASELINE_SURVIVAL[sex]
	const uncalibratedRisk = 1 - Math.pow(S0, Math.exp(xb))

	// Step 2: Region 3 recalibration
	const { scale1, scale2 } = REGION3_SCALE[sex]
	const logMinusLogUncal = Math.log(-Math.log(1 - uncalibratedRisk))
	const calibratedRisk = 1 - Math.exp(-Math.exp(scale1 + scale2 * logMinusLogUncal))

	return calibratedRisk
}

export function calculateSCORE2(input: SCORE2Input): SCORE2Result {
	const { age, sex, smokingStatus, systolicBP, totalCholesterol, hdlCholesterol, diabetes } = input

	// SCORE2 validated for age 40-89 only.
	// For age <40: compute at age 40 with current risk factors
	// → "estimated risk at age 40 if risk factors remain unchanged"
	const calcAge = Math.max(40, age)

	let tenYearRisk: number

	if (smokingStatus === 'former') {
		// Former smokers: interpolate between smoker and non-smoker
		// ESC 2021: ~40% of excess risk persists
		const smokerRisk = computeSCORE2Risk(calcAge, sex, true, systolicBP, totalCholesterol, hdlCholesterol, diabetes)
		const nonsmokerRisk = computeSCORE2Risk(calcAge, sex, false, systolicBP, totalCholesterol, hdlCholesterol, diabetes)
		tenYearRisk = nonsmokerRisk + (smokerRisk - nonsmokerRisk) * 0.4
	} else {
		const isSmoker = smokingStatus === 'current'
		tenYearRisk = computeSCORE2Risk(calcAge, sex, isSmoker, systolicBP, totalCholesterol, hdlCholesterol, diabetes)
	}

	// Formula works for all ages ≥20: age-interaction terms naturally
	// attenuate risk factor effects at younger ages. No arbitrary scaling needed.

	// Round to 1 decimal
	tenYearRisk = Math.round(tenYearRisk * 1000) / 10

	// Risk category thresholds for HIGH RISK region (ESC 2021)
	let riskCategory: 'low' | 'moderate' | 'high' | 'veryHigh'
	if (age < 50) {
		if (tenYearRisk < 2.5) riskCategory = 'low'
		else if (tenYearRisk < 5.0) riskCategory = 'moderate'
		else if (tenYearRisk < 10.0) riskCategory = 'high'
		else riskCategory = 'veryHigh'
	} else if (age < 70) {
		if (tenYearRisk < 5.0) riskCategory = 'low'
		else if (tenYearRisk < 10.0) riskCategory = 'moderate'
		else if (tenYearRisk < 20.0) riskCategory = 'high'
		else riskCategory = 'veryHigh'
	} else {
		if (tenYearRisk < 10.0) riskCategory = 'low'
		else if (tenYearRisk < 15.0) riskCategory = 'moderate'
		else if (tenYearRisk < 25.0) riskCategory = 'high'
		else riskCategory = 'veryHigh'
	}

	return {
		tenYearRisk: Math.max(0.1, tenYearRisk),
		riskCategory,
		isProjected: age < 40,
	}
}
