/**
 * YHI Pillar 4: Early Atherosclerosis Risk
 * Lipid-driven plaque formation risk in young adults.
 *
 * Components:
 * - LDL cholesterol: 25 pts
 * - non-HDL cholesterol: 25 pts
 * - Family history of premature CVD: 25 pts
 * - LDL/HDL ratio: 25 pts
 */

import type { YHIPillar, YHIPillarDetail } from '../../types/calculation.types'

interface AtherosclerosisInput {
	ldl: number
	hdl: number
	totalCholesterol: number
	familyHistory: { prematureCVD: boolean; affectedRelatives: number }
}

function scoreLDL(ldl: number): { pts: number; detail: YHIPillarDetail } {
	// ESC 2021: ideal LDL for young adults <2.6
	let pts: number
	if (ldl < 2.1) pts = 25
	else if (ldl < 2.6) pts = 22
	else if (ldl < 3.4) pts = 16
	else if (ldl < 4.1) pts = 8
	else if (ldl < 4.9) pts = 3
	else pts = 0

	return {
		pts,
		detail: { key: 'ldl', label: 'LDL cholesterol', value: ldl, contribution: pts, maxContribution: 25 },
	}
}

function scoreNonHDL(tc: number, hdl: number): { pts: number; detail: YHIPillarDetail } {
	const nonHDL = tc - hdl
	// ESC 2021: ideal non-HDL <3.0 for young adults
	let pts: number
	if (nonHDL < 2.5) pts = 25
	else if (nonHDL < 3.0) pts = 22
	else if (nonHDL < 3.8) pts = 16
	else if (nonHDL < 4.5) pts = 8
	else if (nonHDL < 5.5) pts = 3
	else pts = 0

	return {
		pts,
		detail: { key: 'nonHDL', label: 'non-HDL cholesterol', value: nonHDL.toFixed(1), contribution: pts, maxContribution: 25 },
	}
}

function scoreFamilyHistory(fh: { prematureCVD: boolean; affectedRelatives: number }): { pts: number; detail: YHIPillarDetail } {
	let pts: number
	if (!fh.prematureCVD) pts = 25
	else if (fh.affectedRelatives === 1) pts = 15
	else pts = 5 // 2+ relatives = strong family history

	return {
		pts,
		detail: { key: 'familyHistory', label: 'Tiền sử gia đình', value: fh.prematureCVD ? `${fh.affectedRelatives} người thân` : 'Không', contribution: pts, maxContribution: 25 },
	}
}

function scoreLDLHDLRatio(ldl: number, hdl: number): { pts: number; detail: YHIPillarDetail } {
	const ratio = ldl / Math.max(hdl, 0.1)
	// <2.0 ideal, 2.0-3.0 acceptable, 3.0-4.0 elevated, >4.0 high
	let pts: number
	if (ratio < 2.0) pts = 25
	else if (ratio < 2.5) pts = 20
	else if (ratio < 3.0) pts = 15
	else if (ratio < 4.0) pts = 8
	else if (ratio < 5.0) pts = 3
	else pts = 0

	return {
		pts,
		detail: { key: 'ldlHdlRatio', label: 'Tỷ lệ LDL/HDL', value: ratio.toFixed(1), contribution: pts, maxContribution: 25 },
	}
}

export function calculateAtherosclerosisPillar(input: AtherosclerosisInput): YHIPillar {
	const scores = [
		scoreLDL(input.ldl),
		scoreNonHDL(input.totalCholesterol, input.hdl),
		scoreFamilyHistory(input.familyHistory),
		scoreLDLHDLRatio(input.ldl, input.hdl),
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
		key: 'atherosclerosis',
		label: 'Nguy cơ xơ vữa động mạch',
		score: pct,
		status,
		detail: scores.map(s => s.detail),
	}
}
