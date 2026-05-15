import {create} from 'zustand'
import {devtools} from 'zustand/middleware'

interface UIState {
	selectedScenario: 'noChange' | 'improved'
	arterySliders: {
		smoking: number
		ldl: number
		bmi: number
		bp: number
	}
	activeCascade: string | null

	setSelectedScenario: (scenario: 'noChange' | 'improved') => void
	setArterySlider: (key: string, value: number) => void
	setActiveCascade: (id: string | null) => void
}

export const useUIStore = create<UIState>()(
	devtools(
		(set) => ({
			selectedScenario: 'noChange',
			arterySliders: {smoking: 0, ldl: 0, bmi: 0, bp: 0},
			activeCascade: null,

			setSelectedScenario: (scenario) => set({selectedScenario: scenario}),
			setArterySlider: (key, value) =>
				set((state) => ({
					arterySliders: {...state.arterySliders, [key]: value},
				})),
			setActiveCascade: (id) => set({activeCascade: id}),
		}),
		{name: 'UIStore'},
	),
)
