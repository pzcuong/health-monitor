/**
 * YHI Pillar 3: Cardiovascular Fitness
 * Functional capacity as predictor of CV health.
 *
 * Components:
 * - Resting Heart Rate: 30 pts
 * - Exercise frequency/type: 25 pts
 * - Estimated VO2max: 25 pts
 * - Active minutes estimate: 20 pts
 */

import type { YHIPillar, YHIPillarDetail } from '../../types/calculation.types'

interface FitnessInput {
	restingHR: number
	exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'
	exerciseType: string[]
	age: number
	sex: 'male' | 'female'
	systolicBP: number
	bmi: number
}

function scoreRestingHR(hr: number): { pts: number; detail: YHIPillarDetail } {
	// Resting HR: strong independent predictor
	let pts: number
	if (hr < 55) pts = 30
	else if (hr < 60) pts = 27
	else if (hr < 65) pts = 24
	else if (hr < 70) pts = 20
	else if (hr < 75) pts = 14
	else if (hr < 80) pts = 8
	else if (hr < 90) pts = 4
	else pts = 0

	return {
		pts,
		detail: { key: 'restingHR', label: 'Nhịp tim nghỉ ngơi', value: `${hr} bpm`, contribution: pts, maxContribution: 30 },
	}
}

function scoreExerciseHabits(freq: string, types: string[]): { pts: number; detail: YHIPillarDetail } {
	// Frequency base score
	const freqMap: Record<string, number> = { '5+': 15, '3-4': 12, '1-2': 5, none: 0 }
	let pts = freqMap[freq] ?? 0

	// Bonus for cardio-type exercise
	const cardioTypes = ['running', 'cycling', 'swimming', 'walking', 'hiit', 'cardio', 'rowing']
	const hasCardio = types.some(t => cardioTypes.includes(t.toLowerCase()))
	if (hasCardio) pts = Math.min(25, pts + 10)

	return {
		pts,
		detail: { key: 'exerciseHabits', label: 'Thói quen tập luyện', value: `${freq}, ${types.join('/')}`, contribution: pts, maxContribution: 25 },
	}
}

function estimateVO2max(age: number, sex: 'male' | 'female', restingHR: number, bmi: number): { vo2: number; pts: number; detail: YHIPillarDetail } {
	// Non-exercise VO2max estimation (Jackson et al.)
	// VO2max = 56.363 + (1.921 if female) - (0.381 × age) - (0.754 × BMI) + (1.894 if HR<60) - (0.811 if HR 60-70)
	let vo2 = 56.363
	if (sex === 'female') vo2 += 1.921
	vo2 -= 0.381 * age
	vo2 -= 0.754 * bmi
	if (restingHR < 60) vo2 += 1.894
	else if (restingHR < 70) vo2 -= 0.811

	vo2 = Math.max(15, Math.min(65, vo2))

	// Scoring: <25 poor, 25-30 low, 30-35 moderate, 35-40 good, 40+ excellent
	let pts: number
	if (vo2 >= 45) pts = 25
	else if (vo2 >= 40) pts = 22
	else if (vo2 >= 35) pts = 17
	else if (vo2 >= 30) pts = 12
	else if (vo2 >= 25) pts = 6
	else pts = 0

	return {
		vo2: Math.round(vo2 * 10) / 10,
		pts,
		detail: { key: 'vo2max', label: 'VO2max ước tính', value: `${Math.round(vo2 * 10) / 10} ml/kg/min`, contribution: pts, maxContribution: 25 },
	}
}

function scoreActiveMinutes(freq: string): { pts: number; detail: YHIPillarDetail } {
	// Rough estimate: none=0min, 1-2=90min, 3-4=180min, 5+=300min
	const minMap: Record<string, number> = { '5+': 300, '3-4': 180, '1-2': 90, none: 0 }
	const mins = minMap[freq] ?? 0

	let pts: number
	if (mins >= 150) pts = 20       // WHO guideline met
	else if (mins >= 100) pts = 14
	else if (mins >= 60) pts = 8
	else if (mins > 0) pts = 4
	else pts = 0

	return {
		pts,
		detail: { key: 'activeMinutes', label: 'Phút hoạt động/tuần', value: `~${mins} phút`, contribution: pts, maxContribution: 20 },
	}
}

export function calculateFitnessPillar(input: FitnessInput): YHIPillar {
	const bmi = input.bmi
	const hrScore = scoreRestingHR(input.restingHR)
	const exerciseScore = scoreExerciseHabits(input.exerciseFrequency, input.exerciseType)
	const vo2Result = estimateVO2max(input.age, input.sex, input.restingHR, bmi)
	const activeScore = scoreActiveMinutes(input.exerciseFrequency)

	const scores = [hrScore, exerciseScore, vo2Result, activeScore]
	const total = scores.reduce((sum, s) => sum + s.pts, 0)
	const maxTotal = scores.reduce((sum, s) => sum + s.detail.maxContribution, 0)
	const pct = Math.round((total / maxTotal) * 100)

	let status: YHIPillar['status']
	if (pct >= 85) status = 'excellent'
	else if (pct >= 70) status = 'good'
	else if (pct >= 50) status = 'moderate'
	else if (pct >= 30) status = 'poor'
	else status = 'critical'

	return {
		key: 'fitness',
		label: 'Thể lực tim mạch',
		score: pct,
		status,
		detail: scores.map(s => s.detail),
	}
}
