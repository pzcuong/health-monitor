import { useTranslation } from 'react-i18next'
import { useDailyTrackingStore } from '@/store/use-daily-tracking-store'

export const TodayGoals = () => {
	const { t } = useTranslation()
	const { habits, toggleHabit } = useDailyTrackingStore()
	const completedCount = habits.filter((h) => h.completed).length
	const progress = (completedCount / habits.length) * 100

	return (
		<div>
			<div className="flex items-center justify-between mb-3">
				<h2 className="text-sm font-semibold text-warm-700">{t('home.goals')}</h2>
				<span className="text-xs text-warm-400">{completedCount}/{habits.length}</span>
			</div>

			{/* Progress bar */}
			<div className="w-full h-1.5 bg-cream-200 rounded-full mb-3 overflow-hidden">
				<div
					className="h-full bg-sage-400 rounded-full transition-all duration-500 ease-out"
					style={{ width: `${progress}%` }}
				/>
			</div>

			<div className="space-y-2">
				{habits.map((habit) => (
					<button
						key={habit.id}
						onClick={() => toggleHabit(habit.id)}
						className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all duration-200 ${
							habit.completed
								? 'bg-sage-50 border-sage-200'
								: 'bg-white border-warm-100 hover:border-warm-200'
						}`}
					>
						<div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
							habit.completed
								? 'bg-sage-500 border-sage-500'
								: 'border-warm-300'
						}`}>
							{habit.completed && (
								<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
									<path d="M20 6L9 17l-5-5" />
								</svg>
							)}
						</div>
						<span className={`text-sm ${
							habit.completed ? 'text-warm-400 line-through' : 'text-warm-700'
						}`}>
							{habit.icon} {habit.label}
						</span>
						<span className="ml-auto text-[10px] text-warm-400">{habit.target}</span>
					</button>
				))}
			</div>
		</div>
	)
}
