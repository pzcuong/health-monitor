import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { ProjectionChart } from '@/views/shared/d3-charts/line-chart'
import type { ProjectionData } from '@/types/calculation.types'

interface FutureProjectionProps {
	data: ProjectionData
}

export const FutureProjection = ({ data }: FutureProjectionProps) => {
	const { t } = useTranslation()
	const [showImproved, setShowImproved] = useState(true)

	return (
		<div>
			<div className="flex items-center justify-between mb-3">
				<h2 className="text-sm font-semibold text-warm-700">{t('insights.projection')}</h2>
				<button
					onClick={() => setShowImproved(!showImproved)}
					className={`text-xs px-3 py-1 rounded-full transition-colors ${
						showImproved
							? 'bg-sage-50 text-sage-600 border border-sage-200'
							: 'bg-cream-100 text-warm-500 border border-warm-200'
					}`}
				>
					{showImproved ? t('insights.showingImproved') : t('insights.hideImproved')}
				</button>
			</div>
			<div className="bg-white rounded-xl p-3 md:p-4 border border-warm-100">
				<ProjectionChart
					noChange={data.noChange}
					improved={data.improved}
					milestones={data.milestones}
					width={typeof window !== 'undefined' && window.innerWidth >= 768 ? 480 : 340}
					height={typeof window !== 'undefined' && window.innerWidth >= 768 ? 280 : 220}
					showImproved={showImproved}
				/>
			</div>
			<p className="text-[10px] text-warm-400 mt-2 text-center">{t('insights.projectionNote')}</p>
		</div>
	)
}
