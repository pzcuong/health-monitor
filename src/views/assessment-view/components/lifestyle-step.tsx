import {useState, useEffect} from 'react'
import {useTranslation} from 'react-i18next'
import {useAssessmentStore} from '@/store/use-assessment-store'
import type {LifestyleData} from '@/types/health-data.types'

export function LifestyleStep() {
	const {t} = useTranslation()
	const {lifestyle, updateLifestyle} = useAssessmentStore()
	const [form, setForm] = useState<LifestyleData>(
		lifestyle ?? {
			smokingStatus: 'never',
			packYears: 0,
			alcoholFrequency: 'occasional',
			exerciseFrequency: '3-4',
			exerciseType: [],
			sleepHours: 7,
			stressLevel: 3,
			sedentaryHours: 6,
		},
	)

	useEffect(() => {
		updateLifestyle(form)
	}, [form, updateLifestyle])

	const set = <K extends keyof LifestyleData>(key: K, value: LifestyleData[K]) =>
		setForm((prev) => ({...prev, [key]: value}))

	return (
		<div className='space-y-6'>
			{/* Smoking */}
			<div>
				<label className='mb-2 block text-xs font-medium text-slate-600'>
					{t('assessment.form.smokingStatus')}
				</label>
				<div className='flex gap-2'>
					{(['never', 'former', 'current'] as const).map((s) => (
						<button
							key={s}
							onClick={() => set('smokingStatus', s)}
							className={`flex-1 rounded-lg border py-2.5 text-sm font-medium transition-all ${
								form.smokingStatus === s
									? s === 'current'
										? 'border-red-500/50 bg-red-500/20 text-red-600'
										: 'border-green-500/50 bg-green-500/20 text-green-600'
									: 'border-gray-300 bg-white text-slate-600 hover:bg-gray-50'
							}`}
						>
							{t(`assessment.form.${s}`)}
						</button>
					))}
				</div>
				{form.smokingStatus !== 'never' && (
					<div className='mt-3'>
						<label className='mb-1 block text-xs text-slate-500'>
							{t('assessment.form.packYears')}
						</label>
						<input
							type='number'
							value={form.packYears}
							onChange={(e) => set('packYears', +e.target.value)}
							min={0}
							max={100}
							className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none transition-all focus:border-red-500/50'
						/>
					</div>
				)}
			</div>

			{/* Alcohol */}
			<div>
				<label className='mb-2 block text-xs font-medium text-slate-600'>
					{t('assessment.form.alcoholFrequency')}
				</label>
				<div className='grid grid-cols-4 gap-2'>
					{(['never', 'occasional', 'regular', 'heavy'] as const).map((f) => (
						<button
							key={f}
							onClick={() => set('alcoholFrequency', f)}
							className={`rounded-lg border py-2 text-xs font-medium transition-all ${
								form.alcoholFrequency === f
									? 'border-orange-500/50 bg-orange-500/20 text-orange-600'
									: 'border-gray-300 bg-white text-slate-600 hover:bg-gray-50'
							}`}
						>
							{t(`assessment.form.${f}`)}
						</button>
					))}
				</div>
			</div>

			{/* Exercise */}
			<div>
				<label className='mb-2 block text-xs font-medium text-slate-600'>
					{t('assessment.form.exerciseFrequency')}
				</label>
				<div className='grid grid-cols-4 gap-2'>
					{(['none', '1-2', '3-4', '5+'] as const).map((f) => (
						<button
							key={f}
							onClick={() => set('exerciseFrequency', f)}
							className={`rounded-lg border py-2 text-xs font-medium transition-all ${
								form.exerciseFrequency === f
									? 'border-blue-500/50 bg-blue-500/20 text-blue-600'
									: 'border-gray-300 bg-white text-slate-600 hover:bg-gray-50'
							}`}
						>
							{t(`assessment.form.${f}`)}
						</button>
					))}
				</div>
			</div>

			{/* Sleep */}
			<div>
				<div className='mb-1 flex items-center justify-between'>
					<label className='text-xs font-medium text-slate-600'>
						{t('assessment.form.sleepHours')}
					</label>
					<span className='text-sm font-bold text-slate-900'>{form.sleepHours}h</span>
				</div>
				<input
					type='range'
					value={form.sleepHours}
					onChange={(e) => set('sleepHours', +e.target.value)}
					min={3}
					max={12}
					step={0.5}
					className='w-full cursor-pointer accent-blue-500'
				/>
				<div className='flex justify-between text-[10px] text-slate-500'>
					<span>3h</span>
					<span>7-9h (tốt)</span>
					<span>12h</span>
				</div>
			</div>

			{/* Stress */}
			<div>
				<div className='mb-1 flex items-center justify-between'>
					<label className='text-xs font-medium text-slate-600'>
						{t('assessment.form.stressLevel')}
					</label>
					<span
						className={`text-sm font-bold ${
							form.stressLevel >= 4 ? 'text-red-600' : form.stressLevel >= 3 ? 'text-yellow-600' : 'text-green-600'
						}`}
					>
						{form.stressLevel}/5
					</span>
				</div>
				<input
					type='range'
					value={form.stressLevel}
					onChange={(e) => set('stressLevel', +e.target.value as 1 | 2 | 3 | 4 | 5)}
					min={1}
					max={5}
					step={1}
					className='w-full cursor-pointer accent-orange-500'
				/>
				<div className='flex justify-between text-[10px] text-slate-500'>
					<span>Thấp</span>
					<span>Cao</span>
				</div>
			</div>

			{/* Sedentary hours */}
			<div>
				<div className='mb-1 flex items-center justify-between'>
					<label className='text-xs font-medium text-slate-600'>
						Thời gian ngồi (giờ/ngày)
					</label>
					<span className={`text-sm font-bold ${form.sedentaryHours >= 8 ? 'text-red-600' : form.sedentaryHours >= 6 ? 'text-yellow-600' : 'text-green-600'}`}>
						{form.sedentaryHours}h
					</span>
				</div>
				<input
					type='range'
					value={form.sedentaryHours}
					onChange={(e) => set('sedentaryHours', +e.target.value)}
					min={1}
					max={14}
					step={1}
					className='w-full cursor-pointer accent-purple-500'
				/>
				<div className='flex justify-between text-[10px] text-slate-500'>
					<span>1h</span>
					<span>&lt;6h (tốt)</span>
					<span>14h</span>
				</div>
			</div>
		</div>
	)
}
