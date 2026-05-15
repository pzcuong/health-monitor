import {useState, useEffect} from 'react'
import {useTranslation} from 'react-i18next'
import {useAssessmentStore} from '@/store/use-assessment-store'
import type {DemographicsData} from '@/types/health-data.types'

export function DemographicsStep() {
	const {t} = useTranslation()
	const {demographics, updateDemographics} = useAssessmentStore()
	const [form, setForm] = useState<DemographicsData>(
		demographics ?? {age: 25, sex: 'male', height: 170, weight: 65, waist: 80},
	)

	useEffect(() => {
		updateDemographics(form)
	}, [form, updateDemographics])

	const set = (key: keyof DemographicsData, value: string | number) =>
		setForm((prev) => ({...prev, [key]: value}))

	const bmi = (form.weight / ((form.height / 100) ** 2)).toFixed(1)

	return (
		<div className='space-y-5'>
			{/* Age & Sex */}
			<div className='grid grid-cols-2 gap-4'>
				<InputField
					label={t('assessment.form.age')}
					type='number'
					value={form.age}
					onChange={(v) => set('age', +v)}
					min={18}
					max={89}
				/>
				<div>
					<label className='mb-1.5 block text-xs font-medium text-slate-400'>
						{t('assessment.form.sex')}
					</label>
					<div className='flex gap-2'>
						{(['male', 'female'] as const).map((s) => (
							<button
								key={s}
								onClick={() => set('sex', s)}
								className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-all ${
									form.sex === s
										? 'bg-red-500/20 text-red-400 ring-1 ring-red-500/50'
										: 'bg-slate-700/50 text-slate-400 hover:bg-slate-700'
								}`}
							>
								{t(`assessment.form.${s}`)}
							</button>
						))}
					</div>
				</div>
			</div>

			{/* Height & Weight */}
			<div className='grid grid-cols-2 gap-4'>
				<InputField
					label={t('assessment.form.height')}
					type='number'
					value={form.height}
					onChange={(v) => set('height', +v)}
					min={100}
					max={250}
					suffix='cm'
				/>
				<InputField
					label={t('assessment.form.weight')}
					type='number'
					value={form.weight}
					onChange={(v) => set('weight', +v)}
					min={30}
					max={250}
					suffix='kg'
				/>
			</div>

			{/* BMI display */}
			<div className='rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm'>
				<span className='text-slate-600'>BMI: </span>
				<span className={`font-bold ${+bmi >= 25 ? 'text-red-600' : +bmi >= 23 ? 'text-yellow-600' : 'text-green-600'}`}>
					{bmi}
				</span>
			</div>

			{/* Waist */}
			<InputField
				label={t('assessment.form.waist')}
				type='number'
				value={form.waist}
				onChange={(v) => set('waist', +v)}
				min={50}
				max={200}
				suffix='cm'
			/>
		</div>
	)
}

function InputField({
	label,
	type,
	value,
	onChange,
	min,
	max,
	suffix,
}: {
	label: string
	type: string
	value: number
	onChange: (v: string) => void
	min?: number
	max?: number
	suffix?: string
}) {
	return (
		<div>
			<label className='mb-1.5 block text-xs font-medium text-slate-600'>{label}</label>
			<div className='relative'>
				<input
					type={type}
					value={value}
					onChange={(e) => onChange(e.target.value)}
					min={min}
					max={max}
					className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-gray-400 outline-none transition-all focus:border-red-500/50 focus:ring-1 focus:ring-red-500/25'
				/>
				{suffix && (
					<span className='absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500'>
						{suffix}
					</span>
				)}
			</div>
		</div>
	)
}
