import { SCORE2Result } from '../../types/calculation.types'

/**
 * Cardiovascular Score Calculator
 * Composite cardiovascular health score (0-100 scale)
 *
 * Components weighted by evidence strength:
 * 1. SCORE2 risk (absolute + relative) — 25 pts
 * 2. Heart age delta — 20 pts
 * 3. Blood pressure — 20 pts
 * 4. Lipid profile (LDL + non-HDL) — 20 pts
 * 5. Smoking — 15 pts
 *
 * References: ESC 2021 Guidelines, AHA 2023 Life's Essential 8
 */

interface CardiovascularScoreInput {
	score2Result: SCORE2Result
	chronologicalAge: number
	heartAge: number
	systolicBP: number
	ldl: number
	smokingStatus: 'never' | 'former' | 'current'
}

function getSCORE2RiskScore(risk: number, age: number): number {
	// Continuous scoring based on absolute risk
	// For young people (<40), even "high" absolute risk is low
	// So we use age-adjusted relative thresholds
	const threshold = age < 50 ? 2.5 : 5.0
	const ratio = risk / threshold

	if (ratio <= 0.3) return 25    // Excellent
	if (ratio <= 0.6) return 20
	if (ratio <= 1.0) return 15
	if (ratio <= 1.5) return 10
	if (ratio <= 2.5) return 5
	return 0                        // Very high
}

function getHeartAgeDeltaScore(chronologicalAge: number, heartAge: number): number {
	const delta = heartAge - chronologicalAge
	if (delta <= -3) return 20      // Heart younger than body
	if (delta <= 0) return 18       // Same age
	if (delta <= 3) return 15
	if (delta <= 5) return 12
	if (delta <= 8) return 8
	if (delta <= 12) return 4
	if (delta <= 15) return 2
	return 0                        // 15+ years older
}

function getBPScore(systolicBP: number): number {
	// 2023 AHA/ACC hypertension guideline categories
	if (systolicBP < 110) return 20  // Optimal
	if (systolicBP < 120) return 18  // Normal
	if (systolicBP < 130) return 15  // Elevated
	if (systolicBP < 140) return 10  // Stage 1 HTN
	if (systolicBP < 160) return 5   // Stage 2 HTN
	return 0                         // Severe
}

function getLipidScore(ldl: number): number {
	// ESC/EAS 2021 dyslipidemia guidelines
	// LDL targets: <2.6 ideal, <3.4 acceptable for low-risk
	if (ldl < 2.1) return 20        // Optimal
	if (ldl < 2.6) return 18        // Near optimal
	if (ldl < 3.4) return 14        // Acceptable
	if (ldl < 4.1) return 8         // Borderline high
	if (ldl < 4.9) return 4         // High
	return 0                         // Very high
}

function getSmokingScore(smokingStatus: 'never' | 'former' | 'current'): number {
	if (smokingStatus === 'never') return 15
	if (smokingStatus === 'former') return 10
	return 0                         // Current smoker
}

export function calculateCardiovascularScore(input: CardiovascularScoreInput): number {
	const {
		score2Result,
		chronologicalAge,
		heartAge,
		systolicBP,
		ldl,
		smokingStatus,
	} = input

	const totalScore =
		getSCORE2RiskScore(score2Result.tenYearRisk, chronologicalAge) +
		getHeartAgeDeltaScore(chronologicalAge, heartAge) +
		getBPScore(systolicBP) +
		getLipidScore(ldl) +
		getSmokingScore(smokingStatus)

	return Math.min(Math.max(0, totalScore), 100)
}
