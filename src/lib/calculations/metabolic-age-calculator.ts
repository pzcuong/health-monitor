/**
 * Metabolic Age Calculator
 * Based on metabolic syndrome criteria (Harmonized IDF/NHLBI/AHA 2009)
 * Estimates metabolic health age
 */

interface MetabolicAgeInput {
	chronologicalAge: number
	sex: 'male' | 'female'
	waist: number
	ldl: number
	hdl: number
	systolicBP: number
	diastolicBP: number
	glucose: number
	hba1c: number
}

function getWaistAdjustment(waist: number, sex: 'male' | 'female'): number {
	// Central obesity thresholds: >=90cm male, >=80cm female
	const threshold = sex === 'male' ? 90 : 80
	return waist >= threshold ? 5 : 0
}

function getTGAdjustment(ldl: number): number {
	// Approximate TG as LDL * 0.8 (when TG not directly available)
	// TG >= 1.7 mmol/L is metabolic syndrome criterion
	const approximatedTG = ldl * 0.8
	return approximatedTG >= 1.7 ? 3 : 0
}

function getHDLAdjustment(hdl: number, sex: 'male' | 'female'): number {
	// Low HDL: <1.0 mmol/L male, <1.3 mmol/L female
	const threshold = sex === 'male' ? 1.0 : 1.3
	return hdl < threshold ? 4 : 0
}

function getBPAdjustment(systolicBP: number, diastolicBP: number): number {
	// Elevated BP: SBP >=130 or DBP >=85
	return (systolicBP >= 130 || diastolicBP >= 85) ? 4 : 0
}

function getGlucoseAdjustment(glucose: number): number {
	// Impaired fasting glucose: >=5.6 mmol/L
	return glucose >= 5.6 ? 5 : 0
}

function getHbA1cAdjustment(hba1c: number): number {
	if (hba1c >= 6.5) return 10  // Diabetes
	if (hba1c >= 5.7) return 5   // Prediabetes
	return 0
}

export function calculateMetabolicAge(input: MetabolicAgeInput): number {
	const {
		chronologicalAge,
		sex,
		waist,
		ldl,
		hdl,
		systolicBP,
		diastolicBP,
		glucose,
		hba1c
	} = input

	// Calculate individual adjustments (metabolic syndrome factors)
	const waistAdjustment = getWaistAdjustment(waist, sex)
	const tgAdjustment = getTGAdjustment(ldl)
	const hdlAdjustment = getHDLAdjustment(hdl, sex)
	const bpAdjustment = getBPAdjustment(systolicBP, diastolicBP)
	const glucoseAdjustment = getGlucoseAdjustment(glucose)
	const hba1cAdjustment = getHbA1cAdjustment(hba1c)

	// Count positive factors
	const positiveFactors = [
		waistAdjustment > 0,
		tgAdjustment > 0,
		hdlAdjustment > 0,
		bpAdjustment > 0,
		glucoseAdjustment > 0,
		hba1cAdjustment > 0
	].filter(Boolean).length

	// Sum adjustments
	let totalAdjustment =
		waistAdjustment +
		tgAdjustment +
		hdlAdjustment +
		bpAdjustment +
		glucoseAdjustment +
		hba1cAdjustment

	// Multiply by 1.5 if 3+ metabolic syndrome factors present
	if (positiveFactors >= 3) {
		totalAdjustment = Math.round(totalAdjustment * 1.5)
	}

	// Metabolic age is chronological age plus adjustment
	return chronologicalAge + totalAdjustment
}
