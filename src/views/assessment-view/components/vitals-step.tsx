import {useState, useEffect} from 'react'
import {useTranslation} from 'react-i18next'
import {useAssessmentStore} from '@/store/use-assessment-store'
import type {VitalsData} from '@/types/health-data.types'

export function VitalsStep() {
	const {t} = useTranslation()
	const {vitals, updateVitals} = useAssessmentStore()
	const [form, setForm] = useState<VitalsData>(
		vitals ?? {systolicBP: 120, diastolicBP: 80, restingHR: 72},
	)

	useEffect(() => {
		updateVitals(form)
	}, [form, updateVitals])

	const set = (key: keyof VitalsData, value: number) =>
		setForm((prev) => ({...prev, [key]: value}))

	const bpStatus =
		form.systolicBP >= 140
			? 'text-red-600'
			: form.systolicBP >= 130
				? 'text-yellow-600'
				: form.systolicBP >= 120
					? 'text-orange-600'
					: 'text-green-600'

	const hrStatus =
		form.restingHR > 100
			? 'text-red-600'
			: form.restingHR > 80
				? 'text-yellow-600'
				: form.restingHR < 60
					? 'text-blue-600'
					: 'text-green-600'

	return (
		<div className='space-y-5'>
			{/* Blood Pressure */}
			<div>
				<label className='mb-3 block text-xs font-medium text-slate-600'>
					Huyết áp (mmHg)
				</label>
				<div className='grid grid-cols-2 gap-4'>
					<div>
						<label className='mb-1 block text-[10px] text-slate-500'>Tâm thu</label>
						<SliderInput
							value={form.systolicBP}
							onChange={(v) => set('systolicBP', v)}
							min={80}
							max={220}
						/>
						<span className={`text-center text-lg font-bold ${bpStatus}`}>
							{form.systolicBP}
						</span>
					</div>
					<div>
						<label className='mb-1 block text-[10px] text-slate-500'>Tâm trương</label>
						<SliderInput
							value={form.diastolicBP}
							onChange={(v) => set('diastolicBP', v)}
							min={40}
							max={140}
						/>
						<span className={`text-center text-lg font-bold ${bpStatus}`}>
							{form.diastolicBP}
						</span>
					</div>
				</div>
			</div>

			{/* Resting HR */}
			<div>
				<label className='mb-1.5 block text-xs font-medium text-slate-600'>
					{t('assessment.form.restingHR')}
				</label>
				<SliderInput
					value={form.restingHR}
					onChange={(v) => set('restingHR', v)}
					min={40}
					max={150}
				/>
				<span className={`text-center text-lg font-bold ${hrStatus}`}>
					{form.restingHR} bpm
				</span>
			</div>
		</div>
	)
}

function SliderInput({
	value,
	onChange,
	min,
	max,
}: {
	value: number
	onChange: (v: number) => void
	min: number
	max: number
}) {
	return (
		<input
			type='range'
			value={value}
			onChange={(e) => onChange(+e.target.value)}
			min={min}
			max={max}
			className='mb-1 w-full cursor-pointer accent-red-500'
		/>
	)
}
