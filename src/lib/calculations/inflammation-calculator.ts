/**
 * Inflammation Score Calculator
 * Estimates systemic inflammation burden (0-100 scale)
 * Based on modifiable inflammatory drivers
 */

interface InflammationInput {
	weight: number
	height: number
	smokingStatus: 'never' | 'former' | 'current'
	hba1c: number
	sleepHours: number
	stressLevel: 1 | 2 | 3 | 4 | 5
	exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'
	processedFoodFrequency: 'rare' | 'occasional' | 'frequent' | 'daily'
}

function getBMI(weight: number, height: number): number {
	// BMI = weight (kg) / height (m)^2
	return weight / Math.pow(height / 100, 2)
}

function getBMIInflammation(bmi: number): number {
	if (bmi >= 30) return 30  // Obese
	if (bmi >= 25) return 15  // Overweight
	return 0
}

function getSmokingInflammation(smokingStatus: 'never' | 'former' | 'current'): number {
	if (smokingStatus === 'current') return 20
	if (smokingStatus === 'former') return 5
	return 0
}

function getSugarInflammation(hba1c: number): number {
	if (hba1c > 5.7) return 15  // Elevated inflammation from insulin resistance
	return 0
}

function getSleepInflammation(sleepHours: number): number {
	if (sleepHours < 6) return 10  // Sleep deprivation increases inflammation
	return 0
}

function getStressInflammation(stressLevel: 1 | 2 | 3 | 4 | 5): number {
	if (stressLevel >= 4) return 10  // High stress increases cortisol & inflammation
	return 0
}

function getExerciseInflammation(exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'): number {
	if (exerciseFrequency === 'none') return 10
	return 0
}

function getDietInflammation(processedFoodFrequency: 'rare' | 'occasional' | 'frequent' | 'daily'): number {
	if (processedFoodFrequency === 'daily') return 10
	if (processedFoodFrequency === 'frequent') return 5
	return 0
}

export function calculateInflammationScore(input: InflammationInput): number {
	const {
		weight,
		height,
		smokingStatus,
		hba1c,
		sleepHours,
		stressLevel,
		exerciseFrequency,
		processedFoodFrequency
	} = input

	// Calculate BMI
	const bmi = getBMI(weight, height)

	// Sum all inflammation factors
	const totalInflammation =
		getBMIInflammation(bmi) +
		getSmokingInflammation(smokingStatus) +
		getSugarInflammation(hba1c) +
		getSleepInflammation(sleepHours) +
		getStressInflammation(stressLevel) +
		getExerciseInflammation(exerciseFrequency) +
		getDietInflammation(processedFoodFrequency)

	// Cap at 100 and normalize to 0-100 scale
	return Math.min(Math.round(totalInflammation), 100)
}
