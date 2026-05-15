export type AssessmentStep = 'demographics' | 'vitals' | 'labs' | 'lifestyle' | 'family-history' | 'diet'

export const ASSESSMENT_STEPS: AssessmentStep[] = [
	'demographics',
	'vitals',
	'labs',
	'lifestyle',
	'family-history',
	'diet',
]

export const STEP_TITLES: Record<AssessmentStep, string> = {
	demographics: 'Thông tin cá nhân',
	vitals: 'Chỉ số sinh tồn',
	labs: 'Xét nghiệm máu',
	lifestyle: 'Lối sống',
	'family-history': 'Tiền sử gia đình',
	diet: 'Chế độ ăn',
}
