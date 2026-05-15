import { useTranslation } from 'react-i18next'
import { InteractiveArtery } from '@/views/dashboard-view/components/interactive-artery'

export const ArterySimulation = () => {
	const { t } = useTranslation()

	return (
		<div>
			<h2 className="text-sm font-semibold text-warm-700 mb-3">{t('insights.artery')}</h2>
			<div className="bg-white rounded-xl border border-warm-100 overflow-hidden">
				<InteractiveArtery />
			</div>
		</div>
	)
}
