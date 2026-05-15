import { useTranslation } from 'react-i18next'
import { ComparisonChart } from '@/views/shared/d3-charts/comparison-chart'

interface AgeComparisonProps {
	heartAge: number
	vesselAge: number
	metabolicAge: number
	chronologicalAge: number
}

export const AgeComparison = ({ heartAge, vesselAge, metabolicAge, chronologicalAge }: AgeComparisonProps) => {
	const { t } = useTranslation()

	return (
		<div>
			<h2 className="text-sm font-semibold text-warm-700 mb-3">{t('insights.ageComparison')}</h2>
			<div className="bg-white rounded-xl p-3 md:p-4 border border-warm-100">
				<ComparisonChart
					data={{
						chronological: chronologicalAge,
						heart: Math.round(heartAge),
						vessel: Math.round(vesselAge),
						metabolic: Math.round(metabolicAge),
					}}
					width={typeof window !== 'undefined' && window.innerWidth >= 768 ? 480 : 340}
					height={typeof window !== 'undefined' && window.innerWidth >= 768 ? 220 : 180}
				/>
			</div>
		</div>
	)
}
