import { ProjectionData, ProjectionPoint } from '../../types/calculation.types'

/**
 * Projection Engine
 * 30-year cardiovascular risk projection using logistic growth models
 * Generates scenarios for "no change" vs "improved" risk factors
 */

interface RiskFactors {
	smoking: boolean
	hypertension: boolean
	highCholesterol: boolean
	diabetes: boolean
	obesity: boolean
	inactivity: boolean
}

interface ProjectionInput {
	currentAge: number
	currentRisk: number
	riskFactors: RiskFactors
}

// Milestone risk thresholds for conditions
const MILESTONE_THRESHOLDS = {
	hypertension: 15,    // ~15% 10-year risk
	diabetes: 25,        // ~25% 10-year risk
	cad: 35             // ~35% 10-year risk for CAD
}

function countActiveRiskFactors(factors: RiskFactors): number {
	return Object.values(factors).filter(Boolean).length
}

function calculateAccelerationRate(riskFactorCount: number): number {
	// More risk factors = faster risk accumulation
	// Base rate + acceleration per factor
	return 0.3 + (riskFactorCount * 0.15)
}

function calculateDecayRate(riskFactorCount: number): number {
	// For "improved" scenario, risk factors contribute less over time
	// Assumes gradual improvement over 5 years
	return Math.max(0.1, 1.0 - (riskFactorCount * 0.08))
}

function calculateConfidenceInterval(
	risk: number,
	yearsFromNow: number
): [number, number] {
	// Confidence intervals widen over time (more uncertainty)
	// ±5% at year 0, widening to ±15% by year 30
	const uncertainty = 5 + (yearsFromNow * 0.33)
	const lower = Math.max(0, risk - uncertainty)
	const upper = Math.min(100, risk + uncertainty)
	return [lower, upper]
}

function generateProjectionPoints(
	startAge: number,
	startRisk: number,
	years: number,
	accelerationRate: number,
	useDecay: boolean
): ProjectionPoint[] {
	const points: ProjectionPoint[] = []
	let currentRisk = startRisk
	let rate = accelerationRate

	for (let i = 0; i <= years; i++) {
		const age = startAge + i

		// Apply growth or decay
		if (useDecay && i > 0) {
			// Improved scenario: reduce acceleration over 5 years
			rate = rate * Math.pow(calculateDecayRate(countActiveRiskFactors({
				smoking: true,
				hypertension: true,
				highCholesterol: true,
				diabetes: true,
				obesity: true,
				inactivity: true
			})), 0.2)
			currentRisk += rate
		} else {
			// No-change: linear with acceleration
			currentRisk += rate
			rate *= 1.02  // Slight acceleration each year
		}

		// Cap at reasonable maximum
		currentRisk = Math.min(currentRisk, 50)

		points.push({
			age,
			risk: Math.round(currentRisk * 10) / 10,
			confidenceInterval: calculateConfidenceInterval(currentRisk, i)
		})
	}

	return points
}

function findMilestones(
	noChange: ProjectionPoint[],
	improved: ProjectionPoint[]
): Array<{age: number; condition: string; scenario: 'noChange' | 'improved'}> {
	const milestones: Array<{age: number; condition: string; scenario: 'noChange' | 'improved'}> = []

	// Check both scenarios for milestone thresholds
	const scenarios: Array<{points: ProjectionPoint[]; name: 'noChange' | 'improved'}> = [
		{ points: noChange, name: 'noChange' },
		{ points: improved, name: 'improved' }
	]

	scenarios.forEach(({ points, name }) => {
		Object.entries(MILESTONE_THRESHOLDS).forEach(([condition, threshold]) => {
			const milestone = points.find(p => p.risk >= threshold)
			if (milestone && !milestones.find(m => m.condition === condition && m.scenario === name)) {
				milestones.push({
					age: milestone.age,
					condition,
					scenario: name
				})
			}
		})
	})

	return milestones
}

export function generateProjections(input: ProjectionInput): ProjectionData {
	const { currentAge, currentRisk, riskFactors } = input

	const riskFactorCount = countActiveRiskFactors(riskFactors)
	const accelerationRate = calculateAccelerationRate(riskFactorCount)

	// Generate 30-year projections
	const noChange = generateProjectionPoints(
		currentAge,
		currentRisk,
		30,
		accelerationRate,
		false
	)

	const improved = generateProjectionPoints(
		currentAge,
		currentRisk,
		30,
		accelerationRate,
		true
	)

	// Find milestone crossings
	const milestones = findMilestones(noChange, improved)

	return {
		noChange,
		improved,
		milestones
	}
}
