/**
 * Recovery Score Calculator
 * Body's recovery capacity score (0-100 scale)
 * Based on sleep quality, exercise, stress, and cardiovascular fitness
 */

interface RecoveryScoreInput {
	sleepHours: number
	exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'
	stressLevel: 1 | 2 | 3 | 4 | 5
	restingHR: number
}

function getSleepScore(sleepHours: number): number {
	// Optimal sleep: 7-9 hours
	if (sleepHours >= 7 && sleepHours <= 9) return 30
	if (sleepHours >= 6 && sleepHours < 7) return 20
	if (sleepHours > 9 && sleepHours <= 10) return 15
	return 10  // <6 hours or >10 hours
}

function getExerciseScore(exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'): number {
	if (exerciseFrequency === '5+') return 30
	if (exerciseFrequency === '3-4') return 25
	if (exerciseFrequency === '1-2') return 15
	return 5  // No exercise
}

function getStressScore(stressLevel: 1 | 2 | 3 | 4 | 5): number {
	// Lower stress = better recovery
	if (stressLevel === 1) return 20
	if (stressLevel === 2) return 15
	if (stressLevel === 3) return 10
	if (stressLevel === 4) return 5
	return 0  // Very high stress
}

function getRestingHRScore(restingHR: number): number {
	// Lower resting HR indicates better cardiovascular fitness
	if (restingHR < 60) return 20  // Athletic
	if (restingHR >= 60 && restingHR < 80) return 15  // Good
	if (restingHR >= 80 && restingHR < 100) return 5  // Elevated
	return 0  // Very high
}

export function calculateRecoveryScore(input: RecoveryScoreInput): number {
	const {
		sleepHours,
		exerciseFrequency,
		stressLevel,
		restingHR
	} = input

	// Sum all component scores
	const totalScore =
		getSleepScore(sleepHours) +
		getExerciseScore(exerciseFrequency) +
		getStressScore(stressLevel) +
		getRestingHRScore(restingHR)

	// Maximum possible is 100 (30+30+20+20)
	// Normalize to 0-100 scale
	return Math.min(Math.round((totalScore / 100) * 100), 100)
}
