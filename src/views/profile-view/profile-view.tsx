import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAssessmentStore } from '@/store/use-assessment-store'
import { useHealthDataStore } from '@/store/use-health-data-store'
import { APP_URL } from '@/configs/app-url.config'

const ProfileView = () => {
	const { t } = useTranslation()
	const navigate = useNavigate()
	const assessmentStore = useAssessmentStore()
	const { score2Result } = useHealthDataStore()

	const demo = assessmentStore.demographics
	const vitals = assessmentStore.vitals
	const labs = assessmentStore.labs
	const lifestyle = assessmentStore.lifestyle
	const familyHistory = assessmentStore.familyHistory

	const handleRetake = () => {
		assessmentStore.resetAssessment()
		navigate(APP_URL.ASSESSMENT)
	}

	return (
		<div className="px-4 pt-6 pb-4 md:px-8 md:pt-8 md:pb-8 max-w-4xl mx-auto space-y-5">
			<div className="flex items-center gap-3">
				<div className="w-12 h-12 rounded-full bg-coral-50 flex items-center justify-center">
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e8604c" strokeWidth="1.5">
						<circle cx="12" cy="8" r="4" />
						<path d="M20 21a8 8 0 00-16 0" />
					</svg>
				</div>
				<div>
					<h1 className="text-lg font-bold text-warm-900">{t('profile.title')}</h1>
					<p className="text-xs text-warm-500">
						{demo ? `${demo.sex === 'male' ? '♂' : '♀'} ${demo.age} ${t('profile.yearsOld')}` : ''}
					</p>
				</div>
			</div>

			{/* SCORE2 Result */}
			{score2Result && (
				<div className="bg-white rounded-xl p-4 border border-warm-100">
					<h2 className="text-xs font-semibold text-warm-500 uppercase tracking-wide mb-2">{t('profile.score2')}</h2>
					<div className="flex items-center gap-3">
						<span className="text-2xl font-bold text-warm-900">{score2Result.tenYearRisk.toFixed(1)}%</span>
						<span className="text-xs text-warm-400">{t('profile.tenYearRisk')}</span>
						<span className={`ml-auto text-xs font-medium px-2.5 py-1 rounded-full ${
							score2Result.riskCategory === 'low'
								? 'bg-sage-50 text-sage-700'
								: score2Result.riskCategory === 'moderate'
									? 'bg-amber-50 text-amber-700'
									: 'bg-coral-50 text-coral-700'
						}`}>
							{score2Result.riskCategory === 'low' ? t('profile.low') :
							 score2Result.riskCategory === 'moderate' ? t('profile.moderateRisk') :
							 t('profile.high')}
						</span>
					</div>
				</div>
			)}

			{/* Desktop: 2-column grid for data sections */}
			<div className="md:grid md:grid-cols-2 md:gap-4 space-y-4 md:space-y-0">
				{/* Personal Info */}
				{demo && (
					<Section title={t('profile.personal')}>
						<DataRow label={t('assessment.form.sex')} value={demo.sex === 'male' ? t('assessment.form.male') : t('assessment.form.female')} />
						<DataRow label={t('assessment.form.age')} value={`${demo.age}`} />
						<DataRow label={t('assessment.form.height')} value={`${demo.height} cm`} />
						<DataRow label={t('assessment.form.weight')} value={`${demo.weight} kg`} />
						<DataRow label={t('assessment.form.waist')} value={`${demo.waist} cm`} />
						<DataRow label="BMI" value={(demo.weight / Math.pow(demo.height / 100, 2)).toFixed(1)} />
					</Section>
				)}

				{/* Vitals */}
				{vitals && (
					<Section title={t('profile.vitals')}>
						<DataRow label={t('assessment.form.systolicBP')} value={`${vitals.systolicBP} mmHg`} />
						<DataRow label={t('assessment.form.diastolicBP')} value={`${vitals.diastolicBP} mmHg`} />
						<DataRow label={t('assessment.form.restingHR')} value={`${vitals.restingHR} bpm`} />
					</Section>
				)}

				{/* Labs - hide optional/zero values */}
				{labs && (
					<Section title={t('profile.labs')}>
						<DataRow label={t('assessment.form.totalCholesterol')} value={`${labs.totalCholesterol} mmol/L`} />
						<DataRow label={t('assessment.form.ldl')} value={`${labs.ldl} mmol/L`} />
						<DataRow label={t('assessment.form.hdl')} value={`${labs.hdl} mmol/L`} />
						<DataRow label={t('assessment.form.glucose')} value={`${labs.glucose} mmol/L`} />
						{labs.hba1c > 0 && <DataRow label={t('assessment.form.hba1c')} value={`${labs.hba1c}%`} />}
					</Section>
				)}

				{/* Lifestyle */}
				{lifestyle && (
					<Section title={t('profile.lifestyle')}>
						<DataRow label={t('assessment.form.smokingStatus')} value={t(`assessment.form.${lifestyle.smokingStatus}`)} />
						<DataRow label={t('assessment.form.sleepHours')} value={`${lifestyle.sleepHours}h`} />
						<DataRow label={t('assessment.form.exerciseFrequency')} value={lifestyle.exerciseFrequency} />
						<DataRow label={t('assessment.form.stressLevel')} value={`${lifestyle.stressLevel}/10`} />
						{(lifestyle.alcoholFrequency === 'regular' || lifestyle.alcoholFrequency === 'heavy') && (
							<DataRow label={t('assessment.form.alcoholFrequency')} value={t(`assessment.form.${lifestyle.alcoholFrequency}`)} />
						)}
						{lifestyle.packYears > 0 && (
							<DataRow label={t('assessment.form.packYears')} value={`${lifestyle.packYears}`} />
						)}
					</Section>
				)}

				{/* Family History - only show if relevant */}
				{familyHistory && familyHistory.prematureCVD && (
					<Section title={t('profile.familyHistory')}>
						<DataRow
							label={t('assessment.form.prematureCVD')}
							value={familyHistory.prematureCVD ? t('profile.yes') : t('profile.no')}
						/>
						{familyHistory.affectedRelatives > 0 && (
							<DataRow label={t('assessment.form.affectedRelatives')} value={`${familyHistory.affectedRelatives}`} />
						)}
					</Section>
				)}
			</div>

			{/* Actions */}
			<div className="pt-2">
				<button
					onClick={handleRetake}
					className="w-full py-3 px-4 rounded-xl bg-white border border-warm-200 text-sm font-medium text-warm-700 hover:bg-cream-50 transition-colors"
				>
					{t('profile.retake')}
				</button>
			</div>
		</div>
	)
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<div className="bg-white rounded-xl border border-warm-100 overflow-hidden">
			<h2 className="text-xs font-semibold text-warm-500 uppercase tracking-wide px-4 pt-3 pb-1">{title}</h2>
			<div className="divide-y divide-warm-100">{children}</div>
		</div>
	)
}

function DataRow({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex items-center justify-between px-4 py-2.5">
			<span className="text-sm text-warm-500">{label}</span>
			<span className="text-sm font-medium text-warm-800">{value}</span>
		</div>
	)
}

export default ProfileView
