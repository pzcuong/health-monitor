import {useTranslation} from 'react-i18next'
import {useHealthDataStore} from '@/store/use-health-data-store'
import {CircularGauge} from '@/views/shared/d3-charts/circular-gauge'

export function BodyDashboard() {
	const {t} = useTranslation()
	const {scores} = useHealthDataStore()

	if (!scores) return null

	const cards = [
		{
			key: 'heartAge',
			value: scores.heartAge,
			isAge: true,
			label: t('dashboard.bodyDashboard.heartAge.title'),
			desc: t('dashboard.bodyDashboard.heartAge.description'),
		},
		{
			key: 'vesselAge',
			value: scores.vesselAge,
			isAge: true,
			label: t('dashboard.bodyDashboard.vesselAge.title'),
			desc: t('dashboard.bodyDashboard.vesselAge.description'),
		},
		{
			key: 'metabolicAge',
			value: scores.metabolicAge,
			isAge: true,
			label: t('dashboard.bodyDashboard.metabolicAge.title'),
			desc: t('dashboard.bodyDashboard.metabolicAge.description'),
		},
		{
			key: 'inflammationScore',
			value: scores.inflammationScore,
			isAge: false,
			label: t('dashboard.bodyDashboard.inflammation.title'),
			desc: t('dashboard.bodyDashboard.inflammation.description'),
		},
		{
			key: 'cardiovascularScore',
			value: scores.cardiovascularScore,
			isAge: false,
			label: t('dashboard.bodyDashboard.cardiovascularScore.title'),
			desc: t('dashboard.bodyDashboard.cardiovascularScore.description'),
		},
		{
			key: 'metabolicScore',
			value: scores.metabolicScore,
			isAge: false,
			label: t('dashboard.bodyDashboard.metabolicScore.title'),
			desc: t('dashboard.bodyDashboard.metabolicScore.description'),
		},
		{
			key: 'lifestyleScore',
			value: scores.lifestyleScore,
			isAge: false,
			label: t('dashboard.bodyDashboard.lifestyleScore.title'),
			desc: t('dashboard.bodyDashboard.lifestyleScore.description'),
		},
		{
			key: 'recoveryScore',
			value: scores.recoveryScore,
			isAge: false,
			label: t('dashboard.bodyDashboard.recoveryScore.title'),
			desc: t('dashboard.bodyDashboard.recoveryScore.description'),
		},
	]

	return (
		<section>
			<h2 className='mb-6 text-xl font-bold text-slate-900'>{t('dashboard.bodyDashboard.title')}</h2>
			<div className='grid grid-cols-2 gap-4 sm:grid-cols-4'>
				{cards.map((card) => (
					<div
						key={card.key}
						className='rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-gray-300 hover:shadow-md'
					>
						{card.isAge ? (
							<AgeDisplay value={card.value} label={card.label} desc={card.desc} />
						) : (
							<>
								<CircularGauge
									value={card.value}
									size={100}
									strokeWidth={8}
								/>
								<p className='mt-2 text-center text-xs font-medium text-slate-700'>
									{card.label}
								</p>
								<p className='text-center text-[10px] text-slate-500'>{card.desc}</p>
							</>
						)}
					</div>
				))}
			</div>
		</section>
	)
}

function AgeDisplay({value, label, desc}: {value: number; label: string; desc: string}) {
	const {demographics} = useAssessmentStore()
	const delta = demographics ? value - demographics.age : 0
	const color =
		delta > 10 ? 'text-red-600' : delta > 5 ? 'text-orange-600' : delta > 0 ? 'text-yellow-600' : 'text-green-600'

	return (
		<div className='flex flex-col items-center'>
			<span className='text-2xl font-bold text-slate-900'>{value}</span>
			<span className='text-xs text-slate-500'>tuổi</span>
			<span className={`mt-1 text-xs font-bold ${color}`}>
				{delta > 0 ? `+${delta}` : delta === 0 ? '=0' : `${delta}`}
			</span>
			<p className='mt-1 text-center text-xs font-medium text-slate-700'>{label}</p>
			<p className='text-center text-[10px] text-slate-500'>{desc}</p>
		</div>
	)
}

// Need to import useAssessmentStore for AgeDisplay
import {useAssessmentStore} from '@/store/use-assessment-store'
