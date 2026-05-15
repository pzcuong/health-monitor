import {lazy} from 'react'

export const MainLayoutLazy = lazy(() => import('@/layouts/main-layout'))
export const AppLayoutLazy = lazy(() => import('@/layouts/app-layout'))
export const LandingViewLazy = lazy(() => import('@/views/landing-view/landing-view'))
export const AssessmentViewLazy = lazy(() => import('@/views/assessment-view/assessment-view'))
export const HomeViewLazy = lazy(() => import('@/views/home-view/home-view'))
export const InsightsViewLazy = lazy(() => import('@/views/insights-view/insights-view'))
export const ProgressViewLazy = lazy(() => import('@/views/progress-view/progress-view'))
export const CoachViewLazy = lazy(() => import('@/views/coach-view/coach-view'))
export const ProfileViewLazy = lazy(() => import('@/views/profile-view/profile-view'))
