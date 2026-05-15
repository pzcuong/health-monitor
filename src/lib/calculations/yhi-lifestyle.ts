/**
 * YHI Pillar 2: Lifestyle Burden
 * Behavior-driven risk accumulation in young adults.
 *
 * Components (max points each):
 * - Smoking: 25 pts
 * - Sleep quality: 20 pts
 * - Sedentary time: 15 pts
 * - Alcohol: 10 pts
 * - Exercise: 15 pts
 * - Stress: 15 pts
 */

import type { YHIPillar, YHIPillarDetail } from '../../types/calculation.types'

interface LifestyleInput {
	smokingStatus: 'never' | 'former' | 'current'
	packYears: number
	sleepHours: number
	sedentaryHours: number
	alcoholFrequency: 'never' | 'occasional' | 'regular' | 'heavy'
	exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'
	stressLevel: 1 | 2 | 3 | 4 | 5
}

function scoreSmoking(status: string, packYears: number): { pts: number; detail: YHIPillarDetail } {
	let pts: number
	if (status === 'never') pts = 25
	else if (status === 'former') pts = Math.max(10, 25 - packYears)
	else pts = Math.max(0, 15 - packYears * 2)

	return {
		pts,
		detail: { key: 'smoking', label: 'Hút thuốc', value: status === 'current' ? `${packYears} pack-years` : status, contribution: pts, maxContribution: 25 },
	}
}

function scoreSleep(hours: number): { pts: number; detail: YHIPillarDetail } {
	let pts: number
	if (hours >= 7 && hours <= 9) pts = 20
	else if (hours >= 6 && hours < 7) pts = 12
	else if (hours > 9 && hours <= 10) pts = 12
	else if (hours >= 5 && hours < 6) pts = 5
	else pts = 0

	return {
		pts,
		detail: { key: 'sleep', label: 'Giấc ngủ', value: `${hours}h/ngày`, contribution: pts, maxContribution: 20 },
	}
}

function scoreSedentary(hours: number): { pts: number; detail: YHIPillarDetail } {
	let pts: number
	if (hours < 4) pts = 15
	else if (hours < 6) pts = 12
	else if (hours < 8) pts = 7
	else if (hours < 10) pts = 3
	else pts = 0

	return {
		pts,
		detail: { key: 'sedentary', label: 'Thời gian ngồi', value: `${hours}h/ngày`, contribution: pts, maxContribution: 15 },
	}
}

function scoreAlcohol(freq: string): { pts: number; detail: YHIPillarDetail } {
	const map: Record<string, number> = { never: 10, occasional: 8, regular: 4, heavy: 0 }
	const pts = map[freq] ?? 8

	return {
		pts,
		detail: { key: 'alcohol', label: 'Rượu bia', value: freq, contribution: pts, maxContribution: 10 },
	}
}

function scoreExercise(freq: string): { pts: number; detail: YHIPillarDetail } {
	const map: Record<string, number> = { '5+': 15, '3-4': 12, '1-2': 6, none: 0 }
	const pts = map[freq] ?? 0

	return {
		pts,
		detail: { key: 'exercise', label: 'Vận động', value: freq, contribution: pts, maxContribution: 15 },
	}
}

function scoreStress(level: number): { pts: number; detail: YHIPillarDetail } {
	let pts: number
	if (level <= 2) pts = 15
	else if (level === 3) pts = 10
	else if (level === 4) pts = 5
	else pts = 0

	return {
		pts,
		detail: { key: 'stress', label: 'Căng thẳng', value: `${level}/5`, contribution: pts, maxContribution: 15 },
	}
}

export function calculateLifestylePillar(input: LifestyleInput): YHIPillar {
	const scores = [
		scoreSmoking(input.smokingStatus, input.packYears),
		scoreSleep(input.sleepHours),
		scoreSedentary(input.sedentaryHours),
		scoreAlcohol(input.alcoholFrequency),
		scoreExercise(input.exerciseFrequency),
		scoreStress(input.stressLevel),
	]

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
		key: 'lifestyle',
		label: 'Lối sống',
		score: pct,
		status,
		detail: scores.map(s => s.detail),
	}
}
