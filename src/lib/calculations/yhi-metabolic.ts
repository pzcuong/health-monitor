/**
 * YHI Pillar 1: Metabolic Health
 * Strongest predictor of future CVD in young adults.
 *
 * Components (max points each):
 * - Waist-to-Height Ratio: 20 pts
 * - Glucose/HbA1c: 20 pts
 * - Triglycerides: 15 pts
 * - HDL: 15 pts
 * - Blood Pressure: 15 pts
 * - BMI: 15 pts
 *
 * References: IDF metabolic syndrome criteria, AHA 2023
 */

import type { YHIPillar, YHIPillarDetail } from '../../types/calculation.types'

interface MetabolicInput {
	weight: number
	height: number
	waist: number
	sex: 'male' | 'female'
	systolicBP: number
	diastolicBP: number
	glucose: number
	hba1c: number
	triglycerides: number
	hdl: number
}

function scoreWaistHeight(waist: number, height: number, sex: 'male' | 'female'): { pts: number; detail: YHIPillarDetail } {
	const ratio = waist / height
	// <0.4 excellent, 0.4-0.5 good, 0.5-0.6 moderate, >0.6 poor
	let pts: number
	if (ratio < 0.4) pts = 20
	else if (ratio < 0.45) pts = 17
	else if (ratio < 0.5) pts = 13
	else if (ratio < 0.55) pts = 8
	else if (ratio < 0.6) pts = 4
	else pts = 0

	return {
		pts,
		detail: {
			key: 'waistHeight',
			label: 'Tỷ lệ eo/chiều cao',
			value: ratio.toFixed(2),
			contribution: pts,
			maxContribution: 20,
		},
	}
}

function scoreGlucose(glucose: number, hba1c: number): { pts: number; detail: YHIPillarDetail } {
	let pts: number
	if (hba1c < 5.0 && glucose < 5.0) pts = 20
	else if (hba1c < 5.4 && glucose < 5.6) pts = 16
	else if (hba1c < 5.7 && glucose < 6.0) pts = 12
	else if (hba1c < 6.0 && glucose < 6.5) pts = 6
	else if (hba1c < 6.5) pts = 3
	else pts = 0 // diabetic

	return {
		pts,
		detail: {
			key: 'glucose',
			label: 'Đường huyết/HbA1c',
			value: `${glucose}/${hba1c}`,
			contribution: pts,
			maxContribution: 20,
		},
	}
}

function scoreTriglycerides(tg: number): { pts: number; detail: YHIPillarDetail } {
	let pts: number
	if (tg < 1.0) pts = 15
	else if (tg < 1.5) pts = 12
	else if (tg < 2.0) pts = 8
	else if (tg < 2.5) pts = 4
	else pts = 0

	return {
		pts,
		detail: {
			key: 'triglycerides',
			label: 'Triglyceride',
			value: tg,
			contribution: pts,
			maxContribution: 15,
		},
	}
}

function scoreHDL(hdl: number, sex: 'male' | 'female'): { pts: number; detail: YHIPillarDetail } {
	const threshold = sex === 'male' ? 1.0 : 1.2
	let pts: number
	if (hdl >= threshold + 0.6) pts = 15
	else if (hdl >= threshold + 0.3) pts = 12
	else if (hdl >= threshold) pts = 9
	else if (hdl >= threshold - 0.2) pts = 5
	else pts = 0

	return {
		pts,
		detail: {
			key: 'hdl',
			label: 'HDL cholesterol',
			value: hdl,
			contribution: pts,
			maxContribution: 15,
		},
	}
}

function scoreBP(systolicBP: number, diastolicBP: number): { pts: number; detail: YHIPillarDetail } {
	let pts: number
	if (systolicBP < 110 && diastolicBP < 70) pts = 15
	else if (systolicBP < 120 && diastolicBP < 80) pts = 13
	else if (systolicBP < 130 && diastolicBP < 85) pts = 9
	else if (systolicBP < 140 && diastolicBP < 90) pts = 5
	else pts = 0

	return {
		pts,
		detail: {
			key: 'bp',
			label: 'Huyết áp',
			value: `${systolicBP}/${diastolicBP}`,
			contribution: pts,
			maxContribution: 15,
		},
	}
}

function scoreBMI(weight: number, height: number): { pts: number; detail: YHIPillarDetail } {
	const bmi = weight / Math.pow(height / 100, 2)
	let pts: number
	if (bmi >= 18.5 && bmi < 23) pts = 15
	else if (bmi >= 23 && bmi < 25) pts = 11
	else if (bmi >= 25 && bmi < 28) pts = 6
	else if (bmi >= 28 && bmi < 30) pts = 3
	else if (bmi < 18.5) pts = 8 // underweight penalty
	else pts = 0 // obese

	return {
		pts,
		detail: {
			key: 'bmi',
			label: 'BMI',
			value: bmi.toFixed(1),
			contribution: pts,
			maxContribution: 15,
		},
	}
}

export function calculateMetabolicPillar(input: MetabolicInput): YHIPillar {
	const scores = [
		scoreWaistHeight(input.waist, input.height, input.sex),
		scoreGlucose(input.glucose, input.hba1c),
		scoreTriglycerides(input.triglycerides),
		scoreHDL(input.hdl, input.sex),
		scoreBP(input.systolicBP, input.diastolicBP),
		scoreBMI(input.weight, input.height),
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
		key: 'metabolic',
		label: 'Sức khỏe chuyển hóa',
		score: pct,
		status,
		detail: scores.map(s => s.detail),
	}
}
