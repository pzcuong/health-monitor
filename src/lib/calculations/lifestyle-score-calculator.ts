/**
 * Lifestyle Score Calculator
 * Overall lifestyle quality score (0-100 scale)
 * Starts at 100 and subtracts penalties for unhealthy behaviors
 */

interface LifestyleScoreInput {
	smokingStatus: 'never' | 'former' | 'current'
	exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'
	sleepHours: number
	stressLevel: 1 | 2 | 3 | 4 | 5
	alcoholFrequency: 'never' | 'occasional' | 'regular' | 'heavy'
	saltIntake: 'low' | 'moderate' | 'high'
	fruitVegServings: number
	processedFoodFrequency: 'rare' | 'occasional' | 'frequent' | 'daily'
}

function getSmokingPenalty(smokingStatus: 'never' | 'former' | 'current'): number {
	if (smokingStatus === 'current') return 30
	if (smokingStatus === 'former') return 10
	return 0
}

function getExercisePenalty(exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'): number {
	if (exerciseFrequency === 'none') return 20
	if (exerciseFrequency === '1-2') return 10
	return 0
}

function getSleepPenalty(sleepHours: number): number {
	if (sleepHours < 6) return 15  // Too little
	if (sleepHours > 9) return 10  // Too much (associated with other issues)
	return 0
}

function getStressPenalty(stressLevel: 1 | 2 | 3 | 4 | 5): number {
	if (stressLevel >= 4) return 10
	if (stressLevel === 3) return 5
	return 0
}

function getAlcoholPenalty(alcoholFrequency: 'never' | 'occasional' | 'regular' | 'heavy'): number {
	if (alcoholFrequency === 'heavy') return 15
	if (alcoholFrequency === 'regular') return 10
	return 0
}

function getSaltPenalty(saltIntake: 'low' | 'moderate' | 'high'): number {
	if (saltIntake === 'high') return 10
	return 0
}

function getFruitVegPenalty(fruitVegServings: number): number {
	if (fruitVegServings < 3) return 10  // Less than 3 servings/day
	return 0
}

function getProcessedFoodPenalty(processedFoodFrequency: 'rare' | 'occasional' | 'frequent' | 'daily'): number {
	if (processedFoodFrequency === 'daily') return 15
	if (processedFoodFrequency === 'frequent') return 8
	return 0
}

export function calculateLifestyleScore(input: LifestyleScoreInput): number {
	const {
		smokingStatus,
		exerciseFrequency,
		sleepHours,
		stressLevel,
		alcoholFrequency,
		saltIntake,
		fruitVegServings,
		processedFoodFrequency
	} = input

	// Start at 100 and subtract penalties
	let score = 100

	score -= getSmokingPenalty(smokingStatus)
	score -= getExercisePenalty(exerciseFrequency)
	score -= getSleepPenalty(sleepHours)
	score -= getStressPenalty(stressLevel)
	score -= getAlcoholPenalty(alcoholFrequency)
	score -= getSaltPenalty(saltIntake)
	score -= getFruitVegPenalty(fruitVegServings)
	score -= getProcessedFoodPenalty(processedFoodFrequency)

	// Clamp to 0-100 range
	return Math.max(0, Math.min(100, score))
}
