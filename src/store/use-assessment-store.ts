import {create} from 'zustand'
import {devtools, persist} from 'zustand/middleware'
import type {
	DemographicsData,
	VitalsData,
	LabsData,
	LifestyleData,
	FamilyHistoryData,
	DietData,
} from '@/types/health-data.types'
import type {AssessmentStep} from '@/types/assessment.types'

interface AssessmentState {
	currentStep: AssessmentStep
	completedSteps: AssessmentStep[]
	demographics: DemographicsData | null
	vitals: VitalsData | null
	labs: LabsData | null
	lifestyle: LifestyleData | null
	familyHistory: FamilyHistoryData | null
	diet: DietData | null

	setCurrentStep: (step: AssessmentStep) => void
	completeStep: (step: AssessmentStep) => void
	updateDemographics: (data: DemographicsData) => void
	updateVitals: (data: VitalsData) => void
	updateLabs: (data: LabsData) => void
	updateLifestyle: (data: LifestyleData) => void
	updateFamilyHistory: (data: FamilyHistoryData) => void
	updateDiet: (data: DietData) => void
	resetAssessment: () => void
	isComplete: () => boolean
}

const initialState = {
	currentStep: 'demographics' as AssessmentStep,
	completedSteps: [] as AssessmentStep[],
	demographics: null as DemographicsData | null,
	vitals: null as VitalsData | null,
	labs: null as LabsData | null,
	lifestyle: null as LifestyleData | null,
	familyHistory: null as FamilyHistoryData | null,
	diet: null as DietData | null,
}

// Ensure persisted data has all fields (handles schema migration from older versions)
function migrateData(state: AssessmentState): AssessmentState {
	if (state.labs && !('triglycerides' in state.labs)) {
		state.labs = {...state.labs, triglycerides: 1.5}
	}
	if (state.lifestyle && !('sedentaryHours' in state.lifestyle)) {
		state.lifestyle = {...state.lifestyle, sedentaryHours: 6}
	}
	if (state.diet && !('sugarBeverageFrequency' in state.diet)) {
		state.diet = {...state.diet, sugarBeverageFrequency: 'occasional'}
	}
	return state
}

export const useAssessmentStore = create<AssessmentState>()(
	devtools(
		persist(
			(set, get) => ({
				...initialState,

				setCurrentStep: (step) => set({currentStep: step}),

				completeStep: (step) =>
					set((state) => ({
						completedSteps: [...new Set([...state.completedSteps, step])],
					})),

				updateDemographics: (data) => set({demographics: data}),
				updateVitals: (data) => set({vitals: data}),
				updateLabs: (data) => set({labs: data}),
				updateLifestyle: (data) => set({lifestyle: data}),
				updateFamilyHistory: (data) => set({familyHistory: data}),
				updateDiet: (data) => set({diet: data}),

				resetAssessment: () => set(initialState),

				isComplete: () => {
					const s = get()
					return !!(
						s.demographics &&
						s.vitals &&
						s.labs &&
						s.lifestyle &&
						s.familyHistory &&
						s.diet
					)
				},
			}),
			{
				name: 'assessment-storage',
				merge: (persisted: Record<string, unknown>, current: AssessmentState) => {
					const merged = {...current, ...(persisted as Partial<AssessmentState>)}
					return migrateData(merged)
				},
			},
		),
		{name: 'AssessmentStore'},
	),
)
