import {create} from 'zustand'
import {devtools} from 'zustand/middleware'
import type {HealthScores, RiskBreakdown, ProjectionData} from '@/types/calculation.types'

interface HealthDataState {
	scores: HealthScores | null
	riskBreakdown: RiskBreakdown | null
	projectionData: ProjectionData | null
	dominantRisk: string | null
	score2Result: {tenYearRisk: number; riskCategory: string} | null

	setScores: (scores: HealthScores) => void
	setRiskBreakdown: (breakdown: RiskBreakdown) => void
	setProjectionData: (data: ProjectionData) => void
	setDominantRisk: (risk: string) => void
	setScore2Result: (result: {tenYearRisk: number; riskCategory: string}) => void
	reset: () => void
}

const initialState = {
	scores: null as HealthScores | null,
	riskBreakdown: null as RiskBreakdown | null,
	projectionData: null as ProjectionData | null,
	dominantRisk: null as string | null,
	score2Result: null as {tenYearRisk: number; riskCategory: string} | null,
}

export const useHealthDataStore = create<HealthDataState>()(
	devtools(
		(set) => ({
			...initialState,

			setScores: (scores) => set({scores}),
			setRiskBreakdown: (breakdown) => set({riskBreakdown: breakdown}),
			setProjectionData: (data) => set({projectionData: data}),
			setDominantRisk: (risk) => set({dominantRisk: risk}),
			setScore2Result: (result) => set({score2Result: result}),
			reset: () => set(initialState),
		}),
		{name: 'HealthDataStore'},
	),
)
