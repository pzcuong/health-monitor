/**
 * YHI Pillar 5: Recovery & Nervous System
 * Sleep debt, autonomic balance, stress resilience.
 *
 * Components:
 * - Sleep debt (deviation from 7-9h): 25 pts
 * - Resting HR (autonomic tone proxy): 20 pts
 * - Stress level: 20 pts
 * - Exercise recovery capacity: 20 pts
 * - Sedentary pattern: 15 pts
 */

import type { YHIPillar, YHIPillarDetail } from '../../types/calculation.types'

interface RecoveryInput {
	sleepHours: number
	restingHR: number
	stressLevel: 1 | 2 | 3 | 4 | 5
	exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'
	sedentaryHours: number
}

function scoreSleepDebt(hours: number): { pts: number; detail: YHIPillarDetail } {
	// Optimal 7-9h. Debt = deviation from 8h baseline
	const debt = Math.abs(hours - 8)
	let pts: number
	if (debt === 0) pts = 25
	else if (debt <= 0.5) pts = 23
	else if (debt <= 1) pts = 18
	else if (debt <= 2) pts = 10
	else if (debt <= 3) pts = 4
	else pts = 0

	return {
		pts,
		detail: { key: 'sleepDebt', label: 'Nợ giấc ngủ', value: debt <= 1 ? 'Tối ưu' : `${debt.toFixed(1)}h`, contribution: pts, maxContribution: 25 },
	}
}

function scoreAutonomicTone(hr: number): { pts: number; detail: YHIPillarDetail } {
	// Lower resting HR = better vagal tone = better recovery
	let pts: number
	if (hr < 55) pts = 20       // Athlete-level
	else if (hr < 60) pts = 18
	else if (hr < 65) pts = 15
	else if (hr < 70) pts = 12
	else if (hr < 75) pts = 7
	else if (hr < 80) pts = 3
	else pts = 0                 // Poor autonomic tone

	return {
		pts,
		detail: { key: 'autonomicTone', label: 'Töne thần kinh tự chủ', value: `${hr} bpm`, contribution: pts, maxContribution: 20 },
	}
}

function scoreStressResilience(level: number): { pts: number; detail: YHIPillarDetail } {
	let pts: number
	if (level <= 1) pts = 20
	else if (level === 2) pts = 16
	else if (level === 3) pts = 11
	else if (level === 4) pts = 5
	else pts = 0

	return {
		pts,
		detail: { key: 'stress', label: 'Khả năng chống chịu', value: `${level}/5`, contribution: pts, maxContribution: 20 },
	}
}

function scoreExerciseRecovery(freq: string): { pts: number; detail: YHIPillarDetail } {
	// Regular exercise improves recovery capacity
	const map: Record<string, number> = { '5+': 20, '3-4': 16, '1-2': 9, none: 0 }

	return {
		pts: map[freq] ?? 0,
		detail: { key: 'exerciseRecovery', label: 'Tập luyện phục hồi', value: freq, contribution: map[freq] ?? 0, maxContribution: 20 },
	}
}

function scoreSedentaryPattern(hours: number): { pts: number; detail: YHIPillarDetail } {
	// Prolonged sitting impairs recovery, increases cortisol
	let pts: number
	if (hours < 4) pts = 15
	else if (hours < 6) pts = 12
	else if (hours < 8) pts = 7
	else if (hours < 10) pts = 3
	else pts = 0

	return {
		pts,
		detail: { key: 'sedentary', label: 'Ngồi lâu', value: `${hours}h/ngày`, contribution: pts, maxContribution: 15 },
	}
}

export function calculateRecoveryPillar(input: RecoveryInput): YHIPillar {
	const scores = [
		scoreSleepDebt(input.sleepHours),
		scoreAutonomicTone(input.restingHR),
		scoreStressResilience(input.stressLevel),
		scoreExerciseRecovery(input.exerciseFrequency),
		scoreSedentaryPattern(input.sedentaryHours),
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
		key: 'recovery',
		label: 'Phục hồi & Thần kinh',
		score: pct,
		status,
		detail: scores.map(s => s.detail),
	}
}
