import { useTranslation } from 'react-i18next'
import { useHealthDataStore } from '@/store/use-health-data-store'
import { useAssessmentStore } from '@/store/use-assessment-store'
import { BodySystems } from './components/body-systems'
import { AgeComparison } from './components/age-comparison'
import { FutureProjection } from './components/future-projection'
import { ArterySimulation } from './components/artery-simulation'

const InsightsView = () => {
	const { t } = useTranslation()
	const { scores, projectionData } = useHealthDataStore()
	const assessmentStore = useAssessmentStore()

	if (!scores) {
		return (
			<div className="flex items-center justify-center min-h-[60vh]">
				<p className="text-warm-400">{t('common.loading')}</p>
			</div>
		)
	}

	return (
		<div className="px-4 pt-6 pb-4 md:px-8 md:pt-8 md:pb-8 max-w-4xl mx-auto space-y-6">
			<div>
				<h1 className="text-xl md:text-2xl font-bold text-warm-900">{t('insights.title')}</h1>
				<p className="text-sm text-warm-500 mt-0.5">{t('insights.subtitle')}</p>
			</div>

			{/* Desktop: body systems + age comparison side by side */}
			<div className="md:grid md:grid-cols-2 md:gap-6 space-y-6 md:space-y-0">
				<BodySystems scores={scores} />
				<AgeComparison
					heartAge={scores.heartAge}
					vesselAge={scores.vesselAge}
					metabolicAge={scores.metabolicAge}
					chronologicalAge={assessmentStore.demographics!.age}
				/>
			</div>

			{/* Desktop: projection + artery side by side */}
			<div className="md:grid md:grid-cols-2 md:gap-6 space-y-6 md:space-y-0">
				{projectionData && (
					<FutureProjection data={projectionData} />
				)}
				<ArterySimulation />
			</div>
		</div>
	)
}

export default InsightsView
