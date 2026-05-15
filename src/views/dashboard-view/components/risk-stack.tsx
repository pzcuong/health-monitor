import {useTranslation} from 'react-i18next'
import {useHealthDataStore} from '@/store/use-health-data-store'
import {StackedBarChart} from '@/views/shared/d3-charts/stacked-bar-chart'

export function RiskStackSection() {
	const {t} = useTranslation()
	const {riskBreakdown, dominantRisk} = useHealthDataStore()

	if (!riskBreakdown) return null

	const chartData = Object.entries(riskBreakdown).map(([_factorKey, val]) => ({
		factor: val.label,
		impact: val.impact,
		color: val.color,
	}))

	return (
		<section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
			<h2 className='mb-2 text-xl font-bold text-slate-900'>{t('dashboard.riskStack.title')}</h2>
			{dominantRisk && (
				<p className='mb-4 text-sm text-orange-600'>
					{t('dashboard.riskStack.dominant', {risk: riskBreakdown[dominantRisk]?.label ?? dominantRisk})}
				</p>
			)}

			<div className='overflow-x-auto'>
				<StackedBarChart data={chartData} width={600} height={300} />
			</div>

			{/* Detail table */}
			<div className='mt-4'>
				<h3 className='mb-2 text-sm font-semibold text-slate-800'>
					{t('dashboard.riskStack.breakdown')}
				</h3>
				<div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
					{Object.entries(riskBreakdown)
						.sort(([, a], [, b]) => b.impact - a.impact)
						.map(([factorKey, val]) => (
							<div
								key={factorKey}
								className={`rounded-lg border p-2.5 shadow-sm ${
									factorKey === dominantRisk
										? 'border-orange-500/50 bg-orange-500/10'
										: 'border-gray-200 bg-white'
								}`}
							>
								<div className='flex items-center gap-2'>
									<span
										className='h-2 w-2 rounded-full'
										style={{backgroundColor: val.color}}
									/>
									<span className='text-xs font-medium text-slate-700'>{val.label}</span>
								</div>
								<span className='text-sm font-bold text-slate-900'>+{val.impact.toFixed(1)}</span>
							</div>
						))}
				</div>
			</div>
		</section>
	)
}
