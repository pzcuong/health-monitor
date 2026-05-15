import {Outlet} from 'react-router-dom'
import {BottomNavigation} from '@/components/bottom-navigation/bottom-navigation'

const AppLayout = () => {
	return (
		<div className="min-h-screen bg-cream-50">
			<BottomNavigation />
			{/* Mobile: full width with bottom padding */}
			<main className="app-content md:ml-56 md:pb-0">
				<Outlet />
			</main>
		</div>
	)
}

export default AppLayout
