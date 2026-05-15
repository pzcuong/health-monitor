export interface RiskWeight {
	factor: string
	weight: number
	reason: string
}

export interface CascadeNode {
	id: string
	label: string
	description: string
	icon?: string
}

export interface CascadeChain {
	id: string
	title: string
	trigger: string
	nodes: CascadeNode[]
	connections: Array<{from: string; to: string; label?: string}>
}

export interface DominantRisk {
	factor: string
	label: string
	contribution: number
	explanation: string
	recommendations: string[]
}
