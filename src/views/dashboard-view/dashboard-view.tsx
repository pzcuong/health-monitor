import {useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {useAssessmentStore} from '@/store/use-assessment-store'
import {useHealthDataStore} from '@/store/use-health-data-store'
import {APP_URL} from '@/configs/app-url.config'
import {calculateAll} from '@/lib/calculations/calculate-all'
import {BodyDashboard} from './components/body-dashboard'
import {HeartTrajectory} from './components/heart-trajectory'
import {DigitalTwinSection} from './components/digital-twin'
import {InteractiveArtery} from './components/interactive-artery'
import {RiskStackSection} from './components/risk-stack'
import {HiddenDamageSection} from './components/hidden-damage'
import {KillerPredictorSection} from './components/killer-predictor'
import {HealthTipsSection} from './components/health-tips'

export default function DashboardView() {
	const {t} = useTranslation()
	const navigate = useNavigate()
	const assessment = useAssessmentStore()
	const {demographics, vitals, labs, lifestyle, familyHistory, diet} = assessment
	const healthStore = useHealthDataStore()

	useEffect(() => {
		if (!assessment.isComplete()) {
			navigate(APP_URL.ASSESSMENT)
			return
		}

		// Run all calculations
		if (!healthStore.scores && demographics && vitals && labs && lifestyle && familyHistory && diet) {
			const results = calculateAll({
				demographics,
				vitals,
				labs,
				lifestyle,
				familyHistory,
				diet,
			})

			healthStore.setScores(results.healthScores)
			healthStore.setScore2Result(results.score2Result)
			healthStore.setRiskBreakdown(results.riskBreakdown)
			healthStore.setProjectionData(results.projectionData)
			healthStore.setDominantRisk(results.dominantRisk)
		}
	}, [assessment, demographics, vitals, labs, lifestyle, familyHistory, diet, healthStore, navigate])

	if (!healthStore.scores) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-gradient-to-br from-white via-gray-50 to-white'>
				<div className='text-center'>
					<div className='mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-red-500 border-t-transparent' />
					<p className='text-slate-600'>{t('common.loading')}</p>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-gradient-to-br from-white via-gray-50 to-white text-slate-900'>
			<div className='mx-auto max-w-5xl px-4 py-8'>
				<header className='mb-10'>
					<h1 className='bg-gradient-to-r from-red-500 via-orange-500 to-red-600 bg-clip-text text-3xl font-bold text-transparent'>
						{t('dashboard.title')}
					</h1>
					<p className='mt-2 text-slate-600'>
						{demographics
							? `${t('dashboard.greeting')} — ${demographics.age} tuổi ${demographics.sex === 'male' ? 'nam' : 'nữ'}`
							: t('dashboard.greeting')}
					</p>
				</header>

				<div className='space-y-12'>
					<BodyDashboard />
					<DigitalTwinSection />
					<HeartTrajectory />
					<InteractiveArtery />
					<RiskStackSection />
					<HiddenDamageSection />
					<KillerPredictorSection />
					<HealthTipsSection />
				</div>

				<footer className='mt-12 border-t border-gray-200 pt-6 text-center text-xs text-slate-500'>
					<p>FutureMe Heart — Công cụ tham khảo, không thay thế tư vấn y tế.</p>
				</footer>
			</div>
		</div>
	)
}
