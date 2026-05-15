import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

interface HeroScoreProps {
	score: number
	heartAge: number
	chronologicalAge: number
}

export const HeroScore = ({ score, heartAge, chronologicalAge }: HeroScoreProps) => {
	const { t } = useTranslation()
	const ringRef = useRef<SVGCircleElement>(null)

	const scoreColor = score >= 80 ? '#4a8d63' : score >= 60 ? '#6aa97e' : score >= 40 ? '#d4943a' : '#e8604c'
	const ageDiff = heartAge - chronologicalAge
	const improving = ageDiff <= 0
	const circumference = 2 * Math.PI * 54
	const offset = circumference - (score / 100) * circumference

	useEffect(() => {
		if (!ringRef.current) return
		const el = ringRef.current
		el.style.strokeDasharray = `${circumference}`
		el.style.strokeDashoffset = `${circumference}`

		const anim = el.animate(
			[
				{ strokeDashoffset: circumference },
				{ strokeDashoffset: offset },
			],
			{ duration: 1200, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
		)
		return () => anim.cancel()
	}, [score, circumference, offset])

	return (
		<div className="relative bg-white rounded-2xl p-5 md:p-8 shadow-sm border border-warm-100">
			<div className="flex items-center gap-5 md:gap-8">
				{/* Score ring */}
				<div className="relative w-28 h-28 md:w-40 md:h-40 flex-shrink-0">
					<svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
						<circle cx="60" cy="60" r="54" fill="none" stroke="#f5f0e8" strokeWidth="8" />
						<circle
							ref={ringRef}
							cx="60" cy="60" r="54"
							fill="none"
							stroke={scoreColor}
							strokeWidth="8"
							strokeLinecap="round"
							className="transition-colors duration-500"
						/>
					</svg>
					<div className="absolute inset-0 flex flex-col items-center justify-center">
						<span className="text-2xl md:text-4xl font-bold text-warm-900">{Math.round(score)}</span>
						<span className="text-[10px] md:text-xs text-warm-500 uppercase tracking-wide">điểm</span>
					</div>
				</div>

				{/* Info */}
				<div className="flex-1 space-y-3">
					<div>
						<p className="text-sm font-semibold text-warm-900">{t('home.heartScore')}</p>
						<p className="text-xs text-warm-500 mt-0.5">{t('home.heartScoreDesc')}</p>
					</div>

					<div className="flex items-center gap-2">
						<span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
							improving
								? 'bg-sage-50 text-sage-600'
								: 'bg-coral-50 text-coral-600'
						}`}>
							{improving ? '↓' : '↑'} {Math.abs(Math.round(ageDiff))} {t('common.years')}
						</span>
						<span className="text-xs text-warm-400">
							{improving ? t('home.younger') : t('home.older')}
						</span>
					</div>

					<div className="text-xs text-warm-400">
						{t('home.heartAge')}: <span className="font-semibold text-warm-700">{Math.round(heartAge)}</span>
						{' / '}
						{t('home.realAge')}: <span className="font-semibold text-warm-700">{chronologicalAge}</span>
					</div>
				</div>
			</div>
		</div>
	)
}
