import {useTranslation} from 'react-i18next'
import {useAssessmentStore} from '@/store/use-assessment-store'
import {useHealthDataStore} from '@/store/use-health-data-store'
import {ComparisonChart} from '@/views/shared/d3-charts/comparison-chart'

export function DigitalTwinSection() {
	const {t} = useTranslation()
	const {demographics} = useAssessmentStore()
	const {scores} = useHealthDataStore()

	if (!scores || !demographics) return null

	const avgDelta = Math.round(
		(scores.heartAge + scores.vesselAge + scores.metabolicAge) / 3 - demographics.age,
	)

	const diffText =
		avgDelta > 0
			? t('dashboard.digitalTwin.older', {years: avgDelta})
			: avgDelta < 0
				? t('dashboard.digitalTwin.younger', {years: Math.abs(avgDelta)})
				: t('dashboard.digitalTwin.same')

	return (
		<section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
			<h2 className='mb-4 text-xl font-bold text-slate-900'>{t('dashboard.digitalTwin.title')}</h2>

			{/* Age difference highlight */}
			<div className='mb-6 rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-center'>
				<p className='text-lg font-bold text-slate-900'>{diffText}</p>
				<p className='mt-1 text-xs text-slate-600'>
					So với tuổi thật của bạn: <span className='font-bold text-blue-600'>{demographics.age}</span>
				</p>
			</div>

			{/* Chart */}
			<ComparisonChart
				data={{
					chronological: demographics.age,
					heart: scores.heartAge,
					vessel: scores.vesselAge,
					metabolic: scores.metabolicAge,
				}}
				width={600}
				height={200}
			/>

			{/* Interpretation */}
			<div className='mt-4 space-y-2'>
				{scores.heartAge > demographics.age + 5 && (
					<InterpretationLine
						color='text-red-600'
						text={`Tuổi tim (${scores.heartAge}) cao hơn đáng kể so với tuổi thật (${demographics.age}). Tim đang chịu nhiều áp lực.`}
					/>
				)}
				{scores.vesselAge > demographics.age + 5 && (
					<InterpretationLine
						color='text-orange-600'
						text={`Mạch máu của bạn tương đương người ${scores.vesselAge} tuổi. Cần giảm LDL và kiểm soát huyết áp.`}
					/>
				)}
				{scores.metabolicAge > demographics.age + 5 && (
					<InterpretationLine
						color='text-purple-600'
						text={`Quá trình chuyển hóa đang già đi ${scores.metabolicAge - demographics.age} năm. Cần cải thiện insulin sensitivity.`}
					/>
				)}
			</div>
		</section>
	)
}

function InterpretationLine({color, text}: {color: string; text: string}) {
	return (
		<div className='flex items-start gap-2'>
			<span className={`mt-0.5 text-xs ${color}`}>●</span>
			<p className='text-xs text-slate-600'>{text}</p>
		</div>
	)
}
