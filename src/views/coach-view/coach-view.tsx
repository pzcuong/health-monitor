import { useTranslation } from 'react-i18next'
import { useHealthDataStore } from '@/store/use-health-data-store'
import { useAssessmentStore } from '@/store/use-assessment-store'

const CoachView = () => {
	const { t } = useTranslation()
	const { scores, dominantRisk } = useHealthDataStore()
	const assessmentStore = useAssessmentStore()

	if (!scores) {
		return (
			<div className="flex items-center justify-center min-h-[60vh]">
				<p className="text-warm-400">{t('common.loading')}</p>
			</div>
		)
	}

	const demo = assessmentStore.demographics
	const lifestyle = assessmentStore.lifestyle
	const labs = assessmentStore.labs

	// Generate coach messages based on data
	const messages: Array<{ type: 'coach' | 'insight' | 'action'; text: string }> = []

	// Greeting
	messages.push({
		type: 'coach',
		text: t('coach.greeting', { name: '' }),
	})

	// Score summary
	messages.push({
		type: 'insight',
		text: t('coach.scoreSummary', {
			score: Math.round(scores.cardiovascularScore),
			heartAge: Math.round(scores.heartAge),
			realAge: demo!.age,
		}),
	})

	// Risk driver
	if (dominantRisk) {
		messages.push({
			type: 'coach',
			text: t('coach.riskDriver', { risk: dominantRisk }),
		})
	}

	// Specific advice based on lifestyle
	if (lifestyle?.smokingStatus === 'current') {
		messages.push({
			type: 'action',
			text: t('coach.quitSmoking'),
		})
	}

	if (lifestyle && lifestyle.sleepHours < 7) {
		messages.push({
			type: 'action',
			text: t('coach.improveSleep', { hours: lifestyle.sleepHours }),
		})
	}

	if (lifestyle && lifestyle.exerciseFrequency === 'none') {
		messages.push({
			type: 'action',
			text: t('coach.startExercise'),
		})
	}

	if (labs && labs.ldl > 3.4) {
		messages.push({
			type: 'action',
			text: t('coach.lowerLDL', { ldl: labs.ldl }),
		})
	}

	if (lifestyle && lifestyle.stressLevel >= 7) {
		messages.push({
			type: 'action',
			text: t('coach.manageStress'),
		})
	}

	// Positive feedback
	if (scores.cardiovascularScore >= 70) {
		messages.push({
			type: 'insight',
			text: t('coach.goodScore'),
		})
	}

	// Daily tip
	messages.push({
		type: 'coach',
		text: t('coach.dailyTip'),
	})

	return (
		<div className="px-4 pt-6 pb-4 md:px-8 md:pt-8 md:pb-8 max-w-4xl mx-auto">
			<div className="flex items-center gap-3 mb-5">
				<div className="w-10 h-10 rounded-full bg-coral-500 flex items-center justify-center">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
						<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
					</svg>
				</div>
				<div>
					<h1 className="text-lg font-bold text-warm-900">{t('coach.title')}</h1>
					<p className="text-xs text-warm-500">{t('coach.subtitle')}</p>
				</div>
			</div>

			<div className="space-y-3">
				{messages.map((msg, i) => (
					<div key={i} className={`flex ${msg.type === 'action' ? 'justify-end' : 'justify-start'}`}>
						<div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
							msg.type === 'coach'
								? 'bg-white border border-warm-100 rounded-tl-sm'
								: msg.type === 'insight'
									? 'bg-coral-50 border border-coral-100 rounded-tl-sm'
									: 'bg-sage-50 border border-sage-200 rounded-tr-sm'
						}`}>
							{msg.type === 'action' && (
								<div className="flex items-center gap-1 mb-1">
									<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4a8d63" strokeWidth="2">
										<path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
										<path d="M22 4L12 14.01l-3-3" />
									</svg>
									<span className="text-[10px] font-semibold text-sage-600 uppercase">{t('coach.action')}</span>
								</div>
							)}
							<p className="text-sm text-warm-800 leading-relaxed">{msg.text}</p>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}

export default CoachView
