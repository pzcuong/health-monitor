import { useTranslation } from 'react-i18next'

interface MorningReadinessProps {
	readiness: number
}

export const MorningReadiness = ({ readiness }: MorningReadinessProps) => {
	const { t } = useTranslation()

	const level = readiness >= 75 ? 'high' : readiness >= 50 ? 'medium' : 'low'
	const color = level === 'high' ? '#4a8d63' : level === 'medium' ? '#d4943a' : '#e8604c'
	const bgColor = level === 'high' ? 'bg-sage-50' : level === 'medium' ? 'bg-amber-50' : 'bg-coral-50'
	const label = level === 'high' ? t('home.readinessHigh') : level === 'medium' ? t('home.readinessMedium') : t('home.readinessLow')

	return (
		<div className={`${bgColor} rounded-xl px-4 py-3 flex items-center gap-3`}>
			<div className="relative w-10 h-10 flex-shrink-0">
				<svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
					<circle cx="18" cy="18" r="15" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="3" />
					<circle
						cx="18" cy="18" r="15"
						fill="none"
						stroke={color}
						strokeWidth="3"
						strokeLinecap="round"
						strokeDasharray={`${2 * Math.PI * 15}`}
						strokeDashoffset={`${2 * Math.PI * 15 * (1 - readiness / 100)}`}
						className="transition-all duration-1000 ease-out"
					/>
				</svg>
				<div className="absolute inset-0 flex items-center justify-center">
					<span className="text-[10px] font-bold" style={{ color }}>{readiness}</span>
				</div>
			</div>
			<div>
				<p className="text-xs font-semibold text-warm-700">{t('home.readiness')}</p>
				<p className="text-[11px] text-warm-500">{label}</p>
			</div>
		</div>
	)
}
