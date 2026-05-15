/**
 * Heart Age / Risk Age Calculator
 * Based on SCORE2 ESC 2021 competing risk model
 *
 * "Risk Age" = the age at which a person with reference-level risk factors
 * would have the same 10-year CVD risk as the current patient.
 *
 * Reference values (ESC 2021):
 * - Non-smoker
 * - SBP = 120 mmHg
 * - Total Cholesterol = 5.0 mmol/L
 * - HDL = 1.3 mmol/L
 * - No diabetes
 *
 * Uses binary search against the SCORE2 formula.
 */

import { calculateSCORE2 } from './score2-calculator'

interface HeartAgeInput {
	chronologicalAge: number
	sex: 'male' | 'female'
	smokingStatus: 'never' | 'former' | 'current'
	systolicBP: number
	totalCholesterol: number
	hdl: number
	hba1c: number
}

// Reference risk factor levels for "optimal" profile
const REFERENCE_SBP = 120
const REFERENCE_TC = 5.0
const REFERENCE_HDL = 1.3

export function calculateHeartAge(input: HeartAgeInput): number {
	const { chronologicalAge, sex, smokingStatus, systolicBP, totalCholesterol, hdl, hba1c } = input
	const hasDiabetes = hba1c >= 6.5 || (hba1c >= 5.7 && chronologicalAge < 40)

	// Step 1: Get patient's actual SCORE2 risk
	const patientRisk = calculateSCORE2({
		age: Math.max(40, chronologicalAge),
		sex,
		smokingStatus,
		systolicBP,
		totalCholesterol,
		hdlCholesterol: hdl,
		diabetes: hasDiabetes,
	}).tenYearRisk

	// Step 2: Binary search for the age where reference-profile risk = patient risk
	// Reference profile: non-smoker, SBP 120, TC 5.0, HDL 1.3, no diabetes
	let lo = 20
	let hi = 90

	// Check bounds
	const riskAt20 = calculateSCORE2({
		age: Math.max(40, lo),
		sex,
		smokingStatus: 'never',
		systolicBP: REFERENCE_SBP,
		totalCholesterol: REFERENCE_TC,
		hdlCholesterol: REFERENCE_HDL,
		diabetes: false,
	}).tenYearRisk

	if (patientRisk <= riskAt20) return Math.max(lo, chronologicalAge)

	// Binary search with 0.1 year precision
	for (let i = 0; i < 50; i++) {
		const mid = (lo + hi) / 2
		const refRisk = calculateSCORE2({
			age: Math.max(40, mid),
			sex,
			smokingStatus: 'never',
			systolicBP: REFERENCE_SBP,
			totalCholesterol: REFERENCE_TC,
			hdlCholesterol: REFERENCE_HDL,
			diabetes: false,
		}).tenYearRisk

		if (refRisk < patientRisk) {
			lo = mid
		} else {
			hi = mid
		}

		if (hi - lo < 0.1) break
	}

	return Math.round((lo + hi) / 2)
}
