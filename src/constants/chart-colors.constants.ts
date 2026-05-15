export const CHART_COLORS = {
	// Score status - warm palette
	excellent: '#4a8d63',
	good: '#6aa97e',
	moderate: '#d4943a',
	poor: '#e8604c',
	critical: '#d44a36',

	// Age comparison - warm tones
	chronological: '#8a7f72',
	heart: '#e8604c',
	vessel: '#d4943a',
	metabolic: '#8b6db5',

	// Projection lines
	noChange: '#e8604c',
	improved: '#4a8d63',
	confidenceBand: 'rgba(232, 96, 76, 0.08)',

	// Risk factors
	smoking: '#d44a36',
	obesity: '#d4943a',
	highBP: '#c4392e',
	highCholesterol: '#d4943a',
	inactivity: '#8b6db5',
	poorSleep: '#6b6090',
	highSugar: '#c44d7a',
	stress: '#d44a36',
	poorDiet: '#9b6bb5',
	familyHistory: '#5a8fb5',

	// Artery
	arteryHealthy: '#fcc7bd',
	arteryPlaque: '#d4943a',
	arteryBlockage: '#6b261c',
	arteryBlood: '#b03a2a',

	// Body systems
	systemCardio: '#e8604c',
	systemMetabolic: '#8b6db5',
	systemRecovery: '#4a8d63',
	systemLifestyle: '#5a8fb5',
	systemStress: '#d4943a',

	// General
	background: '#fdfcfa',
	gridLine: '#e8e2da',
	text: '#1f1c18',
	textMuted: '#b0a598',
	surface: '#ffffff',
	border: '#e8e2da',
} as const

export const RISK_FACTOR_COLORS: Record<string, string> = {
	smoking: CHART_COLORS.smoking,
	obesity: CHART_COLORS.obesity,
	highBP: CHART_COLORS.highBP,
	highCholesterol: CHART_COLORS.highCholesterol,
	inactivity: CHART_COLORS.inactivity,
	poorSleep: CHART_COLORS.poorSleep,
	highSugar: CHART_COLORS.highSugar,
	stress: CHART_COLORS.stress,
	poorDiet: CHART_COLORS.poorDiet,
	familyHistory: CHART_COLORS.familyHistory,
}

export const SYSTEM_COLORS = {
	cardiovascular: { main: '#e8604c', light: '#fef2f0', bg: '#fdfcfa' },
	metabolic: { main: '#8b6db5', light: '#f3f0f8', bg: '#faf8fd' },
	recovery: { main: '#4a8d63', light: '#f0f7f2', bg: '#f5f9f6' },
	lifestyle: { main: '#5a8fb5', light: '#eef4f9', bg: '#f5f9fc' },
	stress: { main: '#d4943a', light: '#fdf5eb', bg: '#fefaf4' },
} as const
