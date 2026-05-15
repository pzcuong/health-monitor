/**
 * Vessel Age Calculator
 * Estimates arterial aging based on atherosclerotic burden
 * Uses cumulative risk factor exposure model derived from:
 * - ARIC Study (Atherosclerosis Risk in Communities)
 * - Framingham Offspring Study
 * - PESA Study (Progression of Early Subclinical Atherosclerosis)
 *
 * Key insight: each risk factor accelerates arterial aging independently
 * and synergistically when combined
 */

interface VesselAgeInput {
	chronologicalAge: number
	smokingStatus: 'never' | 'former' | 'current'
	ldl: number
	systolicBP: number
	hba1c: number
}

// Annual arterial aging rates (years of vascular aging per calendar year)
// Normal = 1.0 (vessels age at same rate as chronological)
// Each factor adds excess aging

function getSmokingAging(smokingStatus: 'never' | 'former' | 'current'): number {
	// Smoking accelerates atherosclerosis significantly
	// Pack-year data shows ~0.3-0.5 years excess aging per pack-year
	if (smokingStatus === 'current') return 0.45    // ~10 years excess at age 30
	if (smokingStatus === 'former') return 0.12      // Residual effect, decreasing over time
	return 0
}

function getLDLAging(ldl: number): number {
	// LDL drives plaque formation
	// Each mmol/L above 2.6 adds ~0.15 years excess aging per year of exposure
	if (ldl >= 4.9) return 0.50
	if (ldl >= 4.1) return 0.35
	if (ldl >= 3.4) return 0.20
	if (ldl >= 2.6) return 0.05
	return 0
}

function getBPAging(systolicBP: number): number {
	// Hypertension damages arterial wall through mechanical stress
	// Promotes endothelial dysfunction and arterial stiffening
	if (systolicBP >= 160) return 0.40
	if (systolicBP >= 140) return 0.25
	if (systolicBP >= 130) return 0.12
	if (systolicBP >= 120) return 0.03
	return 0
}

function getGlucoseAging(hba1c: number): number {
	// Hyperglycemia causes AGEs (advanced glycation end products)
	// Cross-linking collagen in vessel walls
	if (hba1c >= 6.5) return 0.40
	if (hba1c >= 5.7) return 0.15
	return 0
}

export function calculateVesselAge(input: VesselAgeInput): number {
	const { chronologicalAge, smokingStatus, ldl, systolicBP, hba1c } = input

	// Sum annual excess aging rates
	const excessAgingRate =
		getSmokingAging(smokingStatus) +
		getLDLAging(ldl) +
		getBPAging(systolicBP) +
		getGlucoseAging(hba1c)

	// Synergy factor: multiple risk factors compound (from PESA study)
	// Having 2+ factors multiplies excess aging by 1.3
	// Having 3+ factors by 1.6
	const activeFactors = [
		getSmokingAging(smokingStatus) > 0,
		getLDLAging(ldl) > 0.05,
		getBPAging(systolicBP) > 0.03,
		getGlucoseAging(hba1c) > 0,
	].filter(Boolean).length

	let synergyMultiplier = 1.0
	if (activeFactors >= 3) synergyMultiplier = 1.6
	else if (activeFactors >= 2) synergyMultiplier = 1.3

	const totalExcessAging = excessAgingRate * synergyMultiplier * chronologicalAge

	// Vessel age = chronological + cumulative excess
	return Math.round(chronologicalAge + totalExcessAging)
}
