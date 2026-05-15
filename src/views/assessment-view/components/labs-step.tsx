import {useState, useEffect} from 'react'
import {useTranslation} from 'react-i18next'
import {useAssessmentStore} from '@/store/use-assessment-store'
import type {LabsData} from '@/types/health-data.types'

export function LabsStep() {
	const {t} = useTranslation()
	const {labs, updateLabs} = useAssessmentStore()
	const [form, setForm] = useState<LabsData>(
		labs ?? {totalCholesterol: 4.5, ldl: 2.8, hdl: 1.3, glucose: 5.0, hba1c: 5.2, triglycerides: 1.5},
	)

	useEffect(() => {
		updateLabs(form)
	}, [form, updateLabs])

	const set = (key: keyof LabsData, value: number) =>
		setForm((prev) => ({...prev, [key]: value}))

	const nonHDL = (form.totalCholesterol - form.hdl).toFixed(1)

	return (
		<div className='space-y-5'>
			<p className='text-xs text-slate-500'>
				Nếu chưa xét nghiệm, để giá trị mặc định. Đơn vị: mmol/L
			</p>

			<LabSlider
				label={t('assessment.form.totalCholesterol')}
				value={form.totalCholesterol}
				onChange={(v) => set('totalCholesterol', v)}
				min={2}
				max={10}
				step={0.1}
				status={form.totalCholesterol > 6.2 ? 'high' : form.totalCholesterol > 5 ? 'border' : 'normal'}
			/>

			<LabSlider
				label={t('assessment.form.ldl')}
				value={form.ldl}
				onChange={(v) => set('ldl', v)}
				min={1}
				max={7}
				step={0.1}
				status={form.ldl > 4.1 ? 'high' : form.ldl > 3.4 ? 'border' : 'normal'}
			/>

			<LabSlider
				label={t('assessment.form.hdl')}
				value={form.hdl}
				onChange={(v) => set('hdl', v)}
				min={0.5}
				max={3}
				step={0.1}
				status={form.hdl < 1.0 ? 'low' : 'normal'}
			/>

			<LabSlider
				label='Triglyceride'
				value={form.triglycerides}
				onChange={(v) => set('triglycerides', v)}
				min={0.3}
				max={5}
				step={0.1}
				status={form.triglycerides > 2.3 ? 'high' : form.triglycerides > 1.7 ? 'border' : 'normal'}
			/>

			<LabSlider
				label={t('assessment.form.glucose')}
				value={form.glucose}
				onChange={(v) => set('glucose', v)}
				min={3}
				max={15}
				step={0.1}
				status={form.glucose > 7 ? 'high' : form.glucose > 5.6 ? 'border' : 'normal'}
			/>

			<LabSlider
				label={t('assessment.form.hba1c')}
				value={form.hba1c}
				onChange={(v) => set('hba1c', v)}
				min={4}
				max={12}
				step={0.1}
				status={form.hba1c > 6.5 ? 'high' : form.hba1c > 5.7 ? 'border' : 'normal'}
				unit='%'
			/>

			<div className='rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm'>
				<span className='text-slate-600'>Non-HDL: </span>
				<span className='font-bold text-slate-900'>{nonHDL}</span>
				<span className='text-slate-500'> mmol/L</span>
			</div>
		</div>
	)
}

function LabSlider({
	label,
	value,
	onChange,
	min,
	max,
	step,
	status,
	unit = 'mmol/L',
}: {
	label: string
	value: number
	onChange: (v: number) => void
	min: number
	max: number
	step: number
	status: 'normal' | 'border' | 'high' | 'low'
	unit?: string
}) {
	const colorMap = {
		normal: 'text-green-600',
		border: 'text-yellow-600',
		high: 'text-red-600',
		low: 'text-red-600',
	}

	return (
		<div>
			<div className='mb-1 flex items-center justify-between'>
				<label className='text-xs font-medium text-slate-600'>{label}</label>
				<span className={`text-sm font-bold ${colorMap[status]}`}>
					{value.toFixed(1)} <span className='text-[10px] text-slate-500'>{unit}</span>
				</span>
			</div>
			<input
				type='range'
				value={value}
				onChange={(e) => onChange(+e.target.value)}
				min={min}
				max={max}
				step={step}
				className='w-full cursor-pointer accent-red-500'
			/>
		</div>
	)
}
