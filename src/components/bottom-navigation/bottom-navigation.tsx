import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { APP_URL } from '@/configs/app-url.config'

const tabs = [
	{ path: APP_URL.HOME_TAB, labelKey: 'tabs.home', icon: HomeIcon, iconActive: HomeIconActive },
	{ path: APP_URL.INSIGHTS, labelKey: 'tabs.insights', icon: InsightsIcon, iconActive: InsightsIconActive },
	{ path: APP_URL.PROGRESS, labelKey: 'tabs.progress', icon: ProgressIcon, iconActive: ProgressIconActive },
	{ path: APP_URL.COACH, labelKey: 'tabs.coach', icon: CoachIcon, iconActive: CoachIconActive },
	{ path: APP_URL.PROFILE, labelKey: 'tabs.profile', icon: ProfileIcon, iconActive: ProfileIconActive },
] as const

export const BottomNavigation = () => {
	const { t } = useTranslation()
	const location = useLocation()
	const navigate = useNavigate()

	return (
		<>
			{/* Mobile: bottom nav */}
			<nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-warm-200 md:hidden">
				<div className="flex items-center justify-around h-16 px-2">
					{tabs.map((tab) => {
						const isActive = location.pathname === tab.path
						const Icon = isActive ? tab.iconActive : tab.icon
						return (
							<button
								key={tab.path}
								onClick={() => navigate(tab.path)}
								className={`flex flex-col items-center justify-center gap-0.5 min-w-[3.5rem] py-1 transition-colors duration-200 ${
									isActive ? 'text-coral-500' : 'text-warm-400'
								}`}
							>
								<Icon />
								<span className={`text-[10px] font-medium ${isActive ? 'text-coral-500' : 'text-warm-400'}`}>
									{t(tab.labelKey)}
								</span>
							</button>
						)
					})}
				</div>
			</nav>

			{/* Desktop: sidebar */}
			<aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-56 bg-white border-r border-warm-100 flex-col z-40">
				<div className="px-5 pt-6 pb-4">
					<div className="flex items-center gap-2">
						<div className="w-8 h-8 rounded-lg bg-coral-500 flex items-center justify-center">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
								<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
							</svg>
						</div>
						<span className="text-sm font-bold text-warm-900">FutureHeart</span>
					</div>
				</div>

				<nav className="flex-1 px-3 space-y-1">
					{tabs.map((tab) => {
						const isActive = location.pathname === tab.path
						const Icon = isActive ? tab.iconActive : tab.icon
						return (
							<button
								key={tab.path}
								onClick={() => navigate(tab.path)}
								className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
									isActive
										? 'bg-coral-50 text-coral-600'
										: 'text-warm-500 hover:bg-cream-50 hover:text-warm-700'
								}`}
							>
								<Icon />
								<span>{t(tab.labelKey)}</span>
							</button>
						)
					})}
				</nav>

				<div className="px-5 py-4 border-t border-warm-100">
					<p className="text-[10px] text-warm-400">FutureHeart v1.0</p>
				</div>
			</aside>
		</>
	)
}

// Icon components
function HomeIcon() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
			<path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
			<path d="M9 21V12h6v9" />
		</svg>
	)
}
function HomeIconActive() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
			<path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
			<path d="M9 21V12h6v9" fill="none" stroke="currentColor" />
		</svg>
	)
}

function InsightsIcon() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
			<path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" />
			<path d="M12 7v5l3 3" />
		</svg>
	)
}
function InsightsIconActive() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5">
			<circle cx="12" cy="12" r="9" />
			<circle cx="12" cy="12" r="3" fill="white" />
		</svg>
	)
}

function ProgressIcon() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
			<path d="M22 12h-4l-3 9L9 3l-3 9H2" />
		</svg>
	)
}
function ProgressIconActive() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
			<path d="M22 12h-4l-3 9L9 3l-3 9H2" />
		</svg>
	)
}

function CoachIcon() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
			<path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
		</svg>
	)
}
function CoachIconActive() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
			<path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
		</svg>
	)
}

function ProfileIcon() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
			<circle cx="12" cy="8" r="4" />
			<path d="M20 21a8 8 0 00-16 0" />
		</svg>
	)
}
function ProfileIconActive() {
	return (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5">
			<circle cx="12" cy="8" r="4" />
			<path d="M20 21a8 8 0 00-16 0" />
		</svg>
	)
}
