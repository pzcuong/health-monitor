import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useHealthDataStore } from '@/store/use-health-data-store'
import { useAssessmentStore } from '@/store/use-assessment-store'
import { useDailyTrackingStore } from '@/store/use-daily-tracking-store'
import { calculateAll } from '@/lib/calculations/calculate-all'
import { APP_URL } from '@/configs/app-url.config'
import { HeroScore } from './components/hero-score'
import { DailySummary } from './components/daily-summary'
import { TodayGoals } from './components/today-goals'
import { MorningReadiness } from './components/morning-readiness'

const HomeView = () => {
	const { t } = useTranslation()
	const navigate = useNavigate()
	const healthStore = useHealthDataStore()
	const assessmentStore = useAssessmentStore()
	const { today, initializeFromAssessment, morningReadiness } = useDailyTrackingStore()

	const { demographics, vitals, labs, lifestyle, familyHistory, diet } = assessmentStore

	useEffect(() => {
		if (!assessmentStore.isComplete()) {
			navigate(APP_URL.ASSESSMENT)
			return
		}

		if (!healthStore.scores && demographics && vitals && labs && lifestyle && familyHistory && diet) {
			const results = calculateAll({ demographics, vitals, labs, lifestyle, familyHistory, diet })
			healthStore.setScores(results.healthScores)
			healthStore.setScore2Result(results.score2Result)
			healthStore.setRiskBreakdown(results.riskBreakdown)
			healthStore.setProjectionData(results.projectionData)
			healthStore.setDominantRisk(results.dominantRisk)
		}

		if (demographics && vitals && lifestyle) {
			initializeFromAssessment({
				age: demographics.age,
				restingHR: vitals.restingHR,
				sleepHours: lifestyle.sleepHours,
				stressLevel: lifestyle.stressLevel,
				weight: demographics.weight,
				systolicBP: vitals.systolicBP,
				diastolicBP: vitals.diastolicBP,
				smokingStatus: lifestyle.smokingStatus,
				exerciseFrequency: lifestyle.exerciseFrequency,
			})
		}
	}, [])

	if (!healthStore.scores) {
		return (
			<div className="flex items-center justify-center min-h-[60vh]">
				<div className="text-center">
					<div className="mx-auto mb-3 w-8 h-8 rounded-full border-3 border-coral-400 border-t-transparent animate-spin" />
					<p className="text-sm text-warm-400">{t('common.loading')}</p>
				</div>
			</div>
		)
	}

	const scores = healthStore.scores

	return (
		<div className="px-4 pt-6 pb-4 md:px-8 md:pt-8 md:pb-8 max-w-4xl mx-auto space-y-5 md:space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<p className="text-sm text-warm-500">{t('home.greeting')}</p>
					<h1 className="text-xl md:text-2xl font-bold text-warm-900">{t('home.title')}</h1>
				</div>
				<div className="w-10 h-10 rounded-full bg-coral-50 flex items-center justify-center">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e8604c" strokeWidth="2">
						<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
					</svg>
				</div>
			</div>

			{/* Desktop: hero + readiness side by side */}
			<div className="md:grid md:grid-cols-3 md:gap-5 md:space-y-0 space-y-5">
				<div className="md:col-span-2">
					<HeroScore
						score={scores.cardiovascularScore}
						heartAge={scores.heartAge}
						chronologicalAge={demographics!.age}
					/>
				</div>
				<div className="md:col-span-1 space-y-5">
					<MorningReadiness readiness={morningReadiness} />
				</div>
			</div>

			{today && <DailySummary data={today} />}

			<TodayGoals />
		</div>
	)
}

export default HomeView
