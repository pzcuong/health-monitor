import {useCallback} from 'react'
import {useNavigate} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {useAssessmentStore} from '@/store/use-assessment-store'
import {ASSESSMENT_STEPS, STEP_TITLES} from '@/types/assessment.types'
import type {AssessmentStep} from '@/types/assessment.types'
import {APP_URL} from '@/configs/app-url.config'
import {DemographicsStep} from './components/demographics-step'
import {VitalsStep} from './components/vitals-step'
import {LabsStep} from './components/labs-step'
import {LifestyleStep} from './components/lifestyle-step'
import {FamilyHistoryStep} from './components/family-history-step'
import {DietStep} from './components/diet-step'

const STEP_COMPONENTS: Record<AssessmentStep, React.ComponentType> = {
	demographics: DemographicsStep,
	vitals: VitalsStep,
	labs: LabsStep,
	lifestyle: LifestyleStep,
	'family-history': FamilyHistoryStep,
	diet: DietStep,
}

export default function AssessmentView() {
	const {t} = useTranslation()
	const navigate = useNavigate()
	const {currentStep, completedSteps, setCurrentStep, completeStep} = useAssessmentStore()

	const currentIndex = ASSESSMENT_STEPS.indexOf(currentStep)
	const StepComponent = STEP_COMPONENTS[currentStep]

	const goNext = useCallback(() => {
		completeStep(currentStep)
		if (currentIndex < ASSESSMENT_STEPS.length - 1) {
			setCurrentStep(ASSESSMENT_STEPS[currentIndex + 1])
		} else {
			navigate(APP_URL.HOME_TAB)
		}
	}, [currentStep, currentIndex, completeStep, setCurrentStep, navigate])

	const goBack = useCallback(() => {
		if (currentIndex > 0) {
			setCurrentStep(ASSESSMENT_STEPS[currentIndex - 1])
		}
	}, [currentIndex, setCurrentStep])

	const progress = ((currentIndex + 1) / ASSESSMENT_STEPS.length) * 100

	return (
		<div className='min-h-screen bg-gradient-to-br from-white via-gray-50 to-white text-slate-900'>
			<div className='mx-auto max-w-2xl px-4 py-8'>
				{/* Header */}
				<div className='mb-8'>
					<h1 className='mb-2 text-2xl font-bold text-slate-900'>{t('assessment.title')}</h1>
					<p className='text-sm text-slate-600'>
						{t('assessment.progress', {current: currentIndex + 1, total: ASSESSMENT_STEPS.length})}
					</p>

					{/* Progress bar */}
					<div className='mt-4 h-2 overflow-hidden rounded-full bg-gray-200'>
						<div
							className='h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-500'
							style={{width: `${progress}%`}}
						/>
					</div>
				</div>

				{/* Step indicators */}
				<div className='mb-8 flex justify-between'>
					{ASSESSMENT_STEPS.map((step, i) => {
						const isCompleted = completedSteps.includes(step)
						const isCurrent = step === currentStep
						return (
							<button
								key={step}
								onClick={() => {
									if (isCompleted || i <= currentIndex) setCurrentStep(step)
								}}
								className={`flex flex-col items-center gap-1 transition-all ${
									isCurrent
										? 'scale-110'
										: isCompleted
											? 'opacity-80'
											: 'opacity-40'
								}`}
							>
								<div
									className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
										isCurrent
											? 'bg-red-500 text-white'
											: isCompleted
												? 'bg-green-500/20 text-green-600'
												: 'bg-gray-200 text-gray-500'
									}`}
								>
									{isCompleted ? '✓' : i + 1}
								</div>
								<span className='hidden text-[10px] text-slate-700 sm:block'>{STEP_TITLES[step]}</span>
							</button>
						)
					})}
				</div>

				{/* Step content */}
				<div className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
					<h2 className='mb-1 text-lg font-semibold text-slate-900'>{STEP_TITLES[currentStep]}</h2>
					<p className='mb-6 text-sm text-slate-600'>
						{t(`assessment.steps.${currentStep}.description`)}
					</p>

					<StepComponent />
				</div>

				{/* Navigation */}
				<div className='mt-6 flex justify-between'>
					<button
						onClick={goBack}
						disabled={currentIndex === 0}
						className='rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-slate-900 transition-all hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-30'
					>
						{t('common.back')}
					</button>

					<button
						onClick={goNext}
						className='rounded-xl bg-gradient-to-r from-red-500 to-orange-500 px-6 py-3 text-sm font-bold text-white transition-all hover:from-red-600 hover:to-orange-600 hover:shadow-lg hover:shadow-red-500/25'
					>
						{currentIndex === ASSESSMENT_STEPS.length - 1
							? t('common.submit')
							: t('common.next')}
					</button>
				</div>
			</div>
		</div>
	)
}
