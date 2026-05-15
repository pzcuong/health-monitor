import {createBrowserRouter} from 'react-router-dom'
import {APP_URL} from '@/configs/app-url.config'
import {
	MainLayoutLazy,
	AppLayoutLazy,
	LandingViewLazy,
	AssessmentViewLazy,
	HomeViewLazy,
	InsightsViewLazy,
	ProgressViewLazy,
	CoachViewLazy,
	ProfileViewLazy,
} from './lazy-components'

const router = createBrowserRouter([
	{
		path: APP_URL.HOME,
		element: <MainLayoutLazy />,
		children: [
			{index: true, element: <LandingViewLazy />},
		],
	},
	{
		path: APP_URL.ASSESSMENT,
		element: <MainLayoutLazy />,
		children: [
			{index: true, element: <AssessmentViewLazy />},
		],
	},
	{
		element: <AppLayoutLazy />,
		children: [
			{path: APP_URL.HOME_TAB, element: <HomeViewLazy />},
			{path: APP_URL.INSIGHTS, element: <InsightsViewLazy />},
			{path: APP_URL.PROGRESS, element: <ProgressViewLazy />},
			{path: APP_URL.COACH, element: <CoachViewLazy />},
			{path: APP_URL.PROFILE, element: <ProfileViewLazy />},
		],
	},
])

export default router
