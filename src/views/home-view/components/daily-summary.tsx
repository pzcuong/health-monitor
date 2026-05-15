import { useTranslation } from 'react-i18next'
import type { DailyData } from '@/store/use-daily-tracking-store'
import { DAILY_THRESHOLDS } from '@/constants/health-ranges.constants'

interface DailySummaryProps {
	data: DailyData
}

export const DailySummary = ({ data }: DailySummaryProps) => {
	const { t } = useTranslation()

	const metrics = [
		{
			label: t('home.sleep'),
			value: data.sleepHours.toFixed(1),
			unit: 'h',
			icon: (
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b6db5" strokeWidth="1.5">
					<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
				</svg>
			),
			color: data.sleepHours >= DAILY_THRESHOLDS.sleep.good ? 'text-sage-600' : 'text-coral-600',
			bgColor: data.sleepHours >= DAILY_THRESHOLDS.sleep.good ? 'bg-sage-50' : 'bg-coral-50',
		},
		{
			label: t('home.steps'),
			value: data.steps.toLocaleString(),
			unit: '',
			icon: (
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5a8fb5" strokeWidth="1.5">
					<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
				</svg>
			),
			color: data.steps >= DAILY_THRESHOLDS.steps.good ? 'text-sage-600' : 'text-warm-600',
			bgColor: data.steps >= DAILY_THRESHOLDS.steps.good ? 'bg-sage-50' : 'bg-cream-100',
		},
		{
			label: t('home.heartRate'),
			value: String(data.heartRate),
			unit: 'bpm',
			icon: (
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e8604c" strokeWidth="1.5">
					<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
				</svg>
			),
			color: data.heartRate <= DAILY_THRESHOLDS.heartRate.good ? 'text-sage-600' : 'text-coral-600',
			bgColor: data.heartRate <= DAILY_THRESHOLDS.heartRate.good ? 'bg-sage-50' : 'bg-coral-50',
		},
		{
			label: t('home.stress'),
			value: String(data.stressLevel),
			unit: '/10',
			icon: (
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4943a" strokeWidth="1.5">
					<circle cx="12" cy="12" r="10" />
					<path d="M8 14s1.5 2 4 2 4-2 4-2" />
					<line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" />
					<line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" />
				</svg>
			),
			color: data.stressLevel <= DAILY_THRESHOLDS.stress.good ? 'text-sage-600' : 'text-amber-600',
			bgColor: data.stressLevel <= DAILY_THRESHOLDS.stress.good ? 'bg-sage-50' : 'bg-amber-50',
		},
	]

	return (
		<div>
			<h2 className="text-sm font-semibold text-warm-700 mb-3">{t('home.today')}</h2>
			<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
				{metrics.map((m) => (
					<div key={m.label} className={`rounded-xl p-3 ${m.bgColor} border border-warm-100`}>
						<div className="flex items-center gap-1.5 mb-1.5">
							{m.icon}
							<span className="text-[10px] text-warm-500 uppercase tracking-wide">{m.label}</span>
						</div>
						<div className="flex items-baseline gap-0.5">
							<span className={`text-lg font-bold ${m.color}`}>{m.value}</span>
							<span className="text-[10px] text-warm-400">{m.unit}</span>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
