/**
 * Metabolic Score Calculator
 * Metabolic health composite score (0-100 scale)
 * Based on BMI, waist circumference, glucose, HbA1c, and HDL
 */

interface MetabolicScoreInput {
	weight: number
	height: number
	waist: number
	sex: 'male' | 'female'
	glucose: number
	hba1c: number
	hdl: number
}

function getBMI(weight: number, height: number): number {
	return weight / Math.pow(height / 100, 2)
}

function getBMIScore(bmi: number): number {
	// Asian BMI thresholds (more stringent)
	if (bmi < 23) return 25  // Normal
	if (bmi < 25) return 15  // Overweight
	if (bmi < 30) return 5   // Obese class I
	return 0  // Obese class II+
}

function getWaistScore(waist: number, sex: 'male' | 'female'): number {
	// Central obesity thresholds
	const threshold = sex === 'male' ? 90 : 80
	if (waist < threshold) return 20
	return 5  // Elevated waist circumference
}

function getGlucoseScore(glucose: number): number {
	// Fasting glucose in mmol/L
	if (glucose < 5.6) return 20  // Normal
	if (glucose < 6.1) return 10  // Impaired fasting glucose
	if (glucose < 7.0) return 5   // High risk
	return 0  // Diabetes range
}

function getHbA1cScore(hba1c: number): number {
	if (hba1c < 5.7) return 20  // Normal
	if (hba1c < 6.5) return 10  // Prediabetes
	return 0  // Diabetes
}

function getHDLScore(hdl: number, sex: 'male' | 'female'): number {
	// HDL in mmol/L
	const threshold = sex === 'male' ? 1.0 : 1.3
	if (hdl >= threshold) return 15  // Normal
	return 0  // Low HDL
}

export function calculateMetabolicScore(input: MetabolicScoreInput): number {
	const {
		weight,
		height,
		waist,
		sex,
		glucose,
		hba1c,
		hdl
	} = input

	// Calculate BMI
	const bmi = getBMI(weight, height)

	// Sum component scores
	const totalScore =
		getBMIScore(bmi) +
		getWaistScore(waist, sex) +
		getGlucoseScore(glucose) +
		getHbA1cScore(hba1c) +
		getHDLScore(hdl, sex)

	// Maximum possible is 100 (25+20+20+20+15)
	// Already in range, return directly
	return Math.min(totalScore, 100)
}
