export interface HealthScores {
	heartAge: number
	vesselAge: number
	metabolicAge: number
	inflammationScore: number // 0-100
	cardiovascularScore: number // 0-100
	metabolicScore: number // 0-100
	lifestyleScore: number // 0-100
	recoveryScore: number // 0-100
}

export interface SCORE2Result {
	tenYearRisk: number
	riskCategory: 'low' | 'moderate' | 'high' | 'veryHigh'
	/** True if age <40 — risk is projected at age 40, not actual */
	isProjected: boolean
}

// ─── Young Heart Index (age <40) ───

export interface YHIPillar {
	key: string
	label: string
	score: number // 0-100
	status: 'excellent' | 'good' | 'moderate' | 'poor' | 'critical'
	detail: YHIPillarDetail[]
}

export interface YHIPillarDetail {
	key: string
	label: string
	value: number | string
	contribution: number // points contributed (negative = penalty)
	maxContribution: number
}

export interface YoungHeartIndex {
	/** Composite 0-100 score */
	totalScore: number
	status: 'excellent' | 'good' | 'moderate' | 'poor' | 'critical'
	pillars: YHIPillar[]
	/** Projected SCORE2 at age 40 if risk factors unchanged */
	projectedRiskAt40: SCORE2Result
	/** Predicted health milestones */
	milestones: HealthMilestone[]
}

export interface HealthMilestone {
	age: number
	condition: string
	confidence: 'high' | 'moderate' | 'low'
	preventable: boolean
}

// ─── Legacy young risk (kept for compatibility) ───

export interface YoungRiskResult {
	riskScore: number
	riskLevel: 'low' | 'attention' | 'elevated' | 'high'
	activeFactorCount: number
	factors: YoungRiskFactor[]
	projectedRiskAt40: SCORE2Result
}

export interface YoungRiskFactor {
	key: string
	label: string
	active: boolean
	severity: 'none' | 'mild' | 'moderate' | 'high'
	contribution: number
}

// ─── Shared types ───

export interface RiskFactorContribution {
	factor: string
	impact: number
	color: string
}

export interface ProjectionPoint {
	age: number
	risk: number
	confidenceInterval: [number, number]
}

export interface ProjectionData {
	noChange: ProjectionPoint[]
	improved: ProjectionPoint[]
	milestones: Array<{age: number; condition: string; scenario: 'noChange' | 'improved'}>
}

export interface RiskBreakdown {
	[key: string]: {
		value: number
		impact: number
		label: string
		color: string
	}
}

export type ScoreStatus = 'excellent' | 'good' | 'moderate' | 'poor' | 'critical'
