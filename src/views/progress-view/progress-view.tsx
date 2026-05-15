import { useTranslation } from 'react-i18next'
import { useDailyTrackingStore } from '@/store/use-daily-tracking-store'
import { useHealthDataStore } from '@/store/use-health-data-store'

const ProgressView = () => {
	const { t } = useTranslation()
	const { streaks, weekHistory } = useDailyTrackingStore()
	const { scores } = useHealthDataStore()

	if (!scores) {
		return (
			<div className="flex items-center justify-center min-h-[60vh]">
				<p className="text-warm-400">{t('common.loading')}</p>
			</div>
		)
	}

	const completedStreaks = streaks.filter((s) => s.active)
	const maxSteps = Math.max(...weekHistory.map((d) => d.steps), 1)

	return (
		<div className="px-4 pt-6 pb-4 md:px-8 md:pt-8 md:pb-8 max-w-4xl mx-auto space-y-6">
			<div>
				<h1 className="text-xl font-bold text-warm-900">{t('progress.title')}</h1>
				<p className="text-sm text-warm-500 mt-0.5">{t('progress.subtitle')}</p>
			</div>

			{/* Streaks */}
			<div>
				<h2 className="text-sm font-semibold text-warm-700 mb-3">{t('progress.streaks')}</h2>
				{completedStreaks.length > 0 ? (
					<div className="space-y-2">
						{completedStreaks.map((streak) => (
							<div key={streak.id} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-warm-100">
								<div className="text-2xl flame-pulse">{streak.icon}</div>
								<div className="flex-1">
									<p className="text-sm font-medium text-warm-800">{streak.label}</p>
									<p className="text-[10px] text-warm-400">
										{t('progress.best')}: {streak.bestDays} {t('progress.days')}
									</p>
								</div>
								<div className="text-right">
									<p className="text-xl font-bold text-coral-500">{streak.currentDays}</p>
									<p className="text-[10px] text-warm-400">{t('progress.days')}</p>
								</div>
							</div>
						))}
					</div>
				) : (
					<div className="text-center py-6 bg-cream-50 rounded-xl border border-warm-100">
						<p className="text-sm text-warm-500">{t('progress.noStreaks')}</p>
					</div>
				)}
			</div>

			{/* Weekly Steps Trend */}
			{weekHistory.length > 0 && (
				<div>
					<h2 className="text-sm font-semibold text-warm-700 mb-3">{t('progress.weeklySteps')}</h2>
					<div className="bg-white rounded-xl p-4 border border-warm-100">
						<div className="flex items-end gap-1.5 h-24">
							{weekHistory.map((day, i) => {
								const height = (day.steps / maxSteps) * 100
								const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
								const date = new Date(day.date)
								const dayName = dayNames[date.getDay()]
								return (
									<div key={i} className="flex-1 flex flex-col items-center gap-1">
										<span className="text-[9px] text-warm-400">
											{(day.steps / 1000).toFixed(0)}k
										</span>
										<div className="w-full rounded-t-md transition-all duration-500"
											style={{
												height: `${Math.max(8, height)}%`,
												background: day.steps >= 7000 ? '#6aa97e' : '#d9cfc0',
											}}
										/>
										<span className="text-[9px] text-warm-400">{dayName}</span>
									</div>
								)
							})}
						</div>
					</div>
				</div>
			)}

			{/* Health Timeline */}
			<div>
				<h2 className="text-sm font-semibold text-warm-700 mb-3">{t('progress.timeline')}</h2>
				<div className="space-y-0">
					<TimelineItem
						period={t('progress.today')}
						title={t('progress.currentScore', { score: Math.round(scores.cardiovascularScore) })}
						description={t('progress.currentDesc')}
						color="#e8604c"
						active
					/>
					<TimelineItem
						period="1 tháng"
						title={t('progress.monthGoal')}
						description={t('progress.monthDesc')}
						color="#d4943a"
					/>
					<TimelineItem
						period="1 năm"
						title={t('progress.yearGoal')}
						description={t('progress.yearDesc')}
						color="#4a8d63"
					/>
					<TimelineItem
						period="10 năm"
						title={t('progress.decadeGoal')}
						description={t('progress.decadeDesc')}
						color="#5a8fb5"
						last
					/>
				</div>
			</div>

			{/* Achievements */}
			<div>
				<h2 className="text-sm font-semibold text-warm-700 mb-3">{t('progress.achievements')}</h2>
				<div className="grid grid-cols-3 gap-2">
					<AchievementBadge icon="🎯" label={t('progress.firstAssessment')} unlocked />
					<AchievementBadge icon="❤️" label={t('progress.heartCheck')} unlocked={scores.cardiovascularScore >= 60} />
					<AchievementBadge icon="🏃" label={t('progress.weekStreak')} unlocked={streaks.some((s) => s.currentDays >= 7)} />
				</div>
			</div>
		</div>
	)
}

function TimelineItem({ period, title, description, color, active, last }: {
	period: string; title: string; description: string; color: string; active?: boolean; last?: boolean
}) {
	return (
		<div className="flex gap-3">
			<div className="flex flex-col items-center">
				<div className={`w-3 h-3 rounded-full ${active ? 'ring-4 ring-offset-1' : ''}`}
					style={{ backgroundColor: color, ...(active ? { ringColor: `${color}33` } : {}) }}
				/>
				{!last && <div className="w-px flex-1 bg-warm-200 my-1" />}
			</div>
			<div className={`pb-4 ${last ? '' : ''}`}>
				<p className="text-[10px] uppercase tracking-wide font-medium" style={{ color }}>{period}</p>
				<p className="text-sm font-medium text-warm-800">{title}</p>
				<p className="text-xs text-warm-400">{description}</p>
			</div>
		</div>
	)
}

function AchievementBadge({ icon, label, unlocked }: { icon: string; label: string; unlocked: boolean }) {
	return (
		<div className={`flex flex-col items-center gap-1 p-3 rounded-xl border ${
			unlocked ? 'bg-coral-50 border-coral-200' : 'bg-cream-100 border-warm-200 opacity-50'
		}`}>
			<span className={`text-xl ${unlocked ? '' : 'grayscale'}`}>{icon}</span>
			<span className="text-[10px] text-center text-warm-600">{label}</span>
		</div>
	)
}

export default ProgressView
