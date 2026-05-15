import {useTranslation} from 'react-i18next'
import {useHealthDataStore} from '@/store/use-health-data-store'
import {useUIStore} from '@/store/use-ui-store'
import {ProjectionChart} from '@/views/shared/d3-charts/line-chart'

export function HeartTrajectory() {
	const {t} = useTranslation()
	const {projectionData} = useHealthDataStore()
	const {selectedScenario, setSelectedScenario} = useUIStore()

	if (!projectionData) return null

	return (
		<section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
			<h2 className='mb-4 text-xl font-bold text-slate-900'>{t('dashboard.trajectory.title')}</h2>

			{/* Toggle */}
			<div className='mb-4 flex gap-2'>
				<ToggleButton
					active={selectedScenario === 'noChange'}
					onClick={() => setSelectedScenario('noChange')}
					label={t('dashboard.trajectory.noChange')}
					color='red'
				/>
				<ToggleButton
					active={selectedScenario === 'improved'}
					onClick={() => setSelectedScenario('improved')}
					label={t('dashboard.trajectory.improved')}
					color='green'
				/>
			</div>

			{/* Chart */}
			<div className='overflow-x-auto'>
				<ProjectionChart
					noChange={projectionData.noChange}
					improved={projectionData.improved}
					milestones={projectionData.milestones}
					width={700}
					height={350}
					showImproved={selectedScenario === 'improved'}
				/>
			</div>

			{/* Legend */}
			<div className='mt-4 flex flex-wrap gap-4'>
				<LegendItem color='bg-red-500' label='Không thay đổi' />
				{selectedScenario === 'improved' && (
					<LegendItem color='bg-green-500' label='Cải thiện lối sống' />
				)}
				<LegendItem color='bg-amber-400' label='Cột mốc rủi ro' />
			</div>

			{/* Milestones */}
			{projectionData.milestones.length > 0 && (
				<div className='mt-4 space-y-2'>
					<h3 className='text-sm font-semibold text-slate-800'>{t('dashboard.trajectory.milestone')}</h3>
					{projectionData.milestones
						.filter((m) => m.scenario === 'noChange')
						.map((m, i) => (
							<div key={i} className='flex items-center gap-2 text-xs text-slate-600'>
								<span className='h-2 w-2 rounded-full bg-amber-500' />
								<span>
									{m.age} tuổi: <span className='font-medium text-amber-600'>{m.condition}</span>
								</span>
							</div>
						))}
				</div>
			)}
		</section>
	)
}

function ToggleButton({
	active,
	onClick,
	label,
	color,
}: {
	active: boolean
	onClick: () => void
	label: string
	color: 'red' | 'green'
}) {
	const activeClass =
		color === 'red'
			? 'bg-red-500/20 text-red-600 border border-red-500/50'
			: 'bg-green-500/20 text-green-600 border border-green-500/50'

	return (
		<button
			onClick={onClick}
			className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
				active ? activeClass : 'border border-gray-300 bg-white text-slate-600 hover:bg-gray-50'
			}`}
		>
			{label}
		</button>
	)
}

function LegendItem({color, label}: {color: string; label: string}) {
	return (
		<div className='flex items-center gap-2 text-xs text-slate-600'>
			<span className={`h-3 w-3 rounded ${color}`} />
			<span>{label}</span>
		</div>
	)
}
