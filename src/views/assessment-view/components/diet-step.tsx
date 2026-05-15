import {useState, useEffect} from 'react'
import {useTranslation} from 'react-i18next'
import {useAssessmentStore} from '@/store/use-assessment-store'
import type {DietData} from '@/types/health-data.types'

export function DietStep() {
	const {t} = useTranslation()
	const {diet, updateDiet} = useAssessmentStore()
	const [form, setForm] = useState<DietData>(
		diet ?? {saltIntake: 'moderate', fruitVegServings: 3, processedFoodFrequency: 'occasional', sugarBeverageFrequency: 'occasional'},
	)

	useEffect(() => {
		updateDiet(form)
	}, [form, updateDiet])

	return (
		<div className='space-y-6'>
			{/* Salt */}
			<div>
				<label className='mb-2 block text-xs font-medium text-slate-600'>
					{t('assessment.form.saltIntake')}
				</label>
				<div className='flex gap-2'>
					{(['low', 'moderate', 'high'] as const).map((s) => (
						<button
							key={s}
							onClick={() => setForm((prev) => ({...prev, saltIntake: s}))}
							className={`flex-1 rounded-lg border py-2.5 text-sm font-medium transition-all ${
								form.saltIntake === s
									? 'border-orange-500/50 bg-orange-500/20 text-orange-600'
									: 'border-gray-300 bg-white text-slate-600 hover:bg-gray-50'
							}`}
						>
							{t(`assessment.form.${s}`)}
						</button>
					))}
				</div>
			</div>

			{/* Fruit & Veg */}
			<div>
				<div className='mb-1 flex items-center justify-between'>
					<label className='text-xs font-medium text-slate-600'>
						{t('assessment.form.fruitVegServings')}
					</label>
					<span
						className={`text-sm font-bold ${
							form.fruitVegServings >= 5
								? 'text-green-600'
								: form.fruitVegServings >= 3
									? 'text-yellow-600'
									: 'text-red-600'
						}`}
					>
						{form.fruitVegServings} phần/ngày
					</span>
				</div>
				<input
					type='range'
					value={form.fruitVegServings}
					onChange={(e) =>
						setForm((prev) => ({...prev, fruitVegServings: +e.target.value}))
					}
					min={0}
					max={10}
					step={1}
					className='w-full cursor-pointer accent-green-500'
				/>
				<div className='flex justify-between text-[10px] text-slate-500'>
					<span>0</span>
					<span>5+ (khuyến nghị)</span>
					<span>10</span>
				</div>
			</div>

			{/* Processed Food */}
			<div>
				<label className='mb-2 block text-xs font-medium text-slate-600'>
					{t('assessment.form.processedFoodFrequency')}
				</label>
				<div className='flex gap-2'>
					{(['rare', 'occasional', 'frequent', 'daily'] as const).map((f) => (
						<button
							key={f}
							onClick={() =>
								setForm((prev) => ({...prev, processedFoodFrequency: f}))
							}
							className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-all ${
								form.processedFoodFrequency === f
									? 'border-purple-500/50 bg-purple-500/20 text-purple-600'
									: 'border-gray-300 bg-white text-slate-600 hover:bg-gray-50'
							}`}
						>
							{t(`assessment.form.${f}`)}
						</button>
					))}
				</div>
			</div>

			{/* Sugar Beverages */}
			<div>
				<label className='mb-2 block text-xs font-medium text-slate-600'>
					Đồ uống có đường
				</label>
				<div className='flex gap-2'>
					{(['never', 'occasional', 'frequent', 'daily'] as const).map((f) => (
						<button
							key={f}
							onClick={() => setForm((prev) => ({...prev, sugarBeverageFrequency: f}))}
							className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-all ${
								form.sugarBeverageFrequency === f
									? 'border-pink-500/50 bg-pink-500/20 text-pink-600'
									: 'border-gray-300 bg-white text-slate-600 hover:bg-gray-50'
							}`}
						>
							{{never: 'Không bao giờ', occasional: 'Thỉnh thoảng', frequent: 'Thường xuyên', daily: 'Hàng ngày'}[f]}
						</button>
					))}
				</div>
			</div>
		</div>
	)
}
