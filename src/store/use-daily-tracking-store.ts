import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface DailyData {
	date: string
	sleepHours: number
	steps: number
	heartRate: number
	stressLevel: number // 1-5
	weight: number
	systolicBP: number
	diastolicBP: number
}

export interface Habit {
	id: string
	label: string
	icon: string
	completed: boolean
	target: string
}

export interface Streak {
	id: string
	label: string
	icon: string
	currentDays: number
	bestDays: number
	active: boolean
}

interface DailyTrackingState {
	today: DailyData | null
	weekHistory: DailyData[]
	habits: Habit[]
	streaks: Streak[]
	morningReadiness: number | null

	toggleHabit: (id: string) => void
	updateToday: (data: Partial<DailyData>) => void
	initializeFromAssessment: (data: {
		restingHR: number
		sleepHours: number
		stressLevel: number
		weight: number
		systolicBP: number
		diastolicBP: number
		smokingStatus: string
		exerciseFrequency: string
	}) => void
	logDay: () => void
}

function buildDefaultHabits(smokingStatus: string, exerciseFrequency: string): Habit[] {
	const habits: Habit[] = [
		{ id: 'walk', label: 'Đi bộ 7000 bước', icon: '👟', completed: false, target: '7000 bước' },
		{ id: 'sleep', label: 'Ngủ trước 23h', icon: '😴', completed: false, target: '23:00' },
		{ id: 'water', label: 'Uống 2L nước', icon: '💧', completed: false, target: '2 lít' },
		{ id: 'nosugar', label: 'Không đồ ngọt', icon: '🚫', completed: false, target: '0 đồ ngọt' },
	]

	if (exerciseFrequency === 'none' || exerciseFrequency === '1-2') {
		habits.push({ id: 'exercise', label: 'Tập thể dục 30 phút', icon: '🏃', completed: false, target: '30 phút' })
	}

	if (smokingStatus === 'current' || smokingStatus === 'former') {
		habits.unshift({ id: 'nosmoke', label: 'Không hút thuốc', icon: '🫁', completed: false, target: '0 điếu' })
	}

	return habits
}

function buildDefaultStreaks(smokingStatus: string, exerciseFrequency: string): Streak[] {
	const streaks: Streak[] = []

	streaks.push({
		id: 'sleep-well',
		label: 'Ngủ đủ giấc',
		icon: '😴',
		currentDays: 0,
		bestDays: 0,
		active: false,
	})

	if (smokingStatus !== 'current') {
		streaks.push({
			id: 'smoke-free',
			label: 'Không hút thuốc',
			icon: '🫁',
			currentDays: 0,
			bestDays: 0,
			active: false,
		})
	}

	if (exerciseFrequency !== 'none') {
		streaks.push({
			id: 'exercise',
			label: 'Tập thể dục',
			icon: '🏃',
			currentDays: 0,
			bestDays: 0,
			active: false,
		})
	}

	return streaks
}

function calculateMorningReadiness(today: DailyData | null): number | null {
	if (!today) return null

	const sleepScore = Math.min(100, (today.sleepHours / 8) * 100)
	const hrScore = Math.max(0, 100 - Math.abs(today.heartRate - 65) * 3)
	const stressScore = Math.max(0, 100 - today.stressLevel * 20)
	return Math.round(sleepScore * 0.4 + hrScore * 0.3 + stressScore * 0.3)
}

export const useDailyTrackingStore = create<DailyTrackingState>()(
	persist(
		(set, get) => ({
			today: null,
			weekHistory: [],
			habits: [],
			streaks: [],
			morningReadiness: null,

			toggleHabit: (id: string) => {
				set((state) => ({
					habits: state.habits.map((h) =>
						h.id === id ? { ...h, completed: !h.completed } : h
					),
				}))
			},

			updateToday: (data: Partial<DailyData>) => {
				set((state) => {
					const today = state.today
						? { ...state.today, ...data }
						: { date: new Date().toISOString().split('T')[0], sleepHours: 0, steps: 0, heartRate: 0, stressLevel: 3, weight: 0, systolicBP: 0, diastolicBP: 0, ...data }
					return { today, morningReadiness: calculateMorningReadiness(today) }
				})
			},

			initializeFromAssessment: (data) => {
				const state = get()
				// Don't reinitialize if already has real data
				if (state.today && state.weekHistory.length > 0) return

				const todayData: DailyData = {
					date: new Date().toISOString().split('T')[0],
					sleepHours: data.sleepHours,
					steps: 0, // No step data from assessment — user will log
					heartRate: data.restingHR,
					stressLevel: data.stressLevel,
					weight: data.weight,
					systolicBP: data.systolicBP,
					diastolicBP: data.diastolicBP,
				}

				set({
					today: todayData,
					weekHistory: [],
					habits: buildDefaultHabits(data.smokingStatus, data.exerciseFrequency),
					streaks: buildDefaultStreaks(data.smokingStatus, data.exerciseFrequency),
					morningReadiness: calculateMorningReadiness(todayData),
				})
			},

			// Log current day into history, reset habits for new day
			logDay: () => {
				set((state) => {
					if (!state.today) return state

					const history = [...state.weekHistory, state.today]
					// Keep last 30 days
					const trimmed = history.length > 30 ? history.slice(-30) : history

					// Reset habits for new day
					const habits = state.habits.map(h => ({ ...h, completed: false }))

					return {
						weekHistory: trimmed,
						habits,
					}
				})
			},
		}),
		{ name: 'daily-tracking-store' }
	)
)
