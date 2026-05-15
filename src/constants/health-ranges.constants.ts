export const HEALTH_RANGES = {
	age: {min: 18, max: 89, optimal: null},
	height: {min: 100, max: 250, optimal: null},
	weight: {min: 30, max: 250, optimal: null},
	waist: {
		male: {normal: 94, high: 102},
		female: {normal: 80, high: 88},
	},
	bmi: {underweight: 18.5, normal: 23, overweight: 25, obese: 30},
	systolicBP: {low: 90, normal: 120, elevated: 130, high: 140, crisis: 180},
	diastolicBP: {low: 60, normal: 80, high: 90, crisis: 120},
	restingHR: {low: 40, normal: 72, high: 100},
	totalCholesterol: {normal: 5.0, borderline: 6.2, high: 7.0},
	ldl: {optimal: 2.6, normal: 3.4, borderline: 4.1, high: 4.9},
	hdl: {male: {low: 1.0, normal: 1.3}, female: {low: 1.2, normal: 1.5}},
	glucose: {normal: 5.6, prediabetes: 6.1, diabetes: 7.0},
	hba1c: {normal: 5.7, prediabetes: 6.5, diabetes: 7.0},
	sleep: {min: 4, max: 12, optimal: [7, 9]},
} as const

/** Daily tracking display thresholds (AHA/WHO guidelines) */
export const DAILY_THRESHOLDS = {
	sleep: { good: 7, unit: 'h' },
	steps: { good: 7000, unit: 'bước' },
	heartRate: { good: 75, unit: 'bpm' },
	stress: { good: 4, unit: '/5' },
} as const

export const SCORE2_THRESHOLDS = {
	low: 2.5,
	moderate: 5,
	high: 10,
} as const

export const SCORE_COLORS = {
	excellent: '#22c55e',
	good: '#84cc16',
	moderate: '#eab308',
	poor: '#f97316',
	critical: '#ef4444',
} as const
