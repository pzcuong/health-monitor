import { useTranslation } from 'react-i18next'
import type { HealthScores } from '@/types/calculation.types'
import { SYSTEM_COLORS } from '@/constants/chart-colors.constants'

interface BodySystemsProps {
	scores: HealthScores
}

const systems = [
	{ key: 'cardiovascularScore', labelKey: 'insights.cardio', id: 'cardiovascular' as const },
	{ key: 'metabolicScore', labelKey: 'insights.metabolic', id: 'metabolic' as const },
	{ key: 'recoveryScore', labelKey: 'insights.recovery', id: 'recovery' as const },
	{ key: 'lifestyleScore', labelKey: 'insights.lifestyle', id: 'lifestyle' as const },
	{ key: 'inflammationScore', labelKey: 'insights.stress', id: 'stress' as const },
] as const

export const BodySystems = ({ scores }: BodySystemsProps) => {
	const { t } = useTranslation()

	return (
		<div>
			<h2 className="text-sm font-semibold text-warm-700 mb-3">{t('insights.bodySystems')}</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
				{systems.map((sys) => {
					const value = Math.round(scores[sys.key as keyof HealthScores] as number)
					const colors = SYSTEM_COLORS[sys.id]
					const status = value >= 75 ? t('common.good') : value >= 50 ? t('common.moderate') : t('common.poor')

					return (
						<div key={sys.key} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white border border-warm-100">
							<div className="relative w-9 h-9 flex-shrink-0">
								<svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
									<circle cx="18" cy="18" r="14" fill="none" stroke={colors.light} strokeWidth="3" />
									<circle
										cx="18" cy="18" r="14"
										fill="none"
										stroke={colors.main}
										strokeWidth="3"
										strokeLinecap="round"
										strokeDasharray={`${2 * Math.PI * 14}`}
										strokeDashoffset={`${2 * Math.PI * 14 * (1 - value / 100)}`}
										className="transition-all duration-700 ease-out"
									/>
								</svg>
							</div>
							<div className="flex-1 min-w-0">
								<p className="text-sm font-medium text-warm-800">{t(sys.labelKey)}</p>
								<p className="text-[10px] text-warm-400">{status}</p>
							</div>
							<span className="text-lg font-bold" style={{ color: colors.main }}>{value}</span>
						</div>
					)
				})}
			</div>
		</div>
	)
}
