import {useState, useEffect} from 'react'
import {useTranslation} from 'react-i18next'
import {useAssessmentStore} from '@/store/use-assessment-store'
import type {FamilyHistoryData} from '@/types/health-data.types'

export function FamilyHistoryStep() {
	const {t} = useTranslation()
	const {familyHistory, updateFamilyHistory} = useAssessmentStore()
	const [form, setForm] = useState<FamilyHistoryData>(
		familyHistory ?? {prematureCVD: false, affectedRelatives: 0},
	)

	useEffect(() => {
		updateFamilyHistory(form)
	}, [form, updateFamilyHistory])

	return (
		<div className='space-y-6'>
			<div className='rounded-lg border border-blue-200 bg-blue-50/50 p-4'>
				<p className='mb-3 text-sm text-slate-700'>
					Bệnh tim mạch sớm = bệnh tim mạch ở nam &lt;55 tuổi hoặc nữ &lt;65 tuổi
					trong gia đình hàng (cha mẹ, anh chị em ruột).
				</p>

				<div className='flex gap-3'>
					{[true, false].map((v) => (
						<button
							key={String(v)}
							onClick={() =>
								setForm((prev) => ({
									...prev,
									prematureCVD: v,
									affectedRelatives: v ? prev.affectedRelatives : 0,
								}))
							}
							className={`flex-1 rounded-lg border py-3 text-sm font-medium transition-all ${
								form.prematureCVD === v
									? v
										? 'border-red-500/50 bg-red-500/20 text-red-600'
										: 'border-green-500/50 bg-green-500/20 text-green-600'
									: 'border-gray-300 bg-white text-slate-600 hover:bg-gray-50'
							}`}
						>
							{v ? 'Có' : 'Không'}
						</button>
					))}
				</div>
			</div>

			{form.prematureCVD && (
				<>
					<div>
						<label className='mb-1.5 block text-xs font-medium text-slate-600'>
							{t('assessment.form.affectedRelatives')}
						</label>
						<input
							type='number'
							value={form.affectedRelatives}
							onChange={(e) =>
								setForm((prev) => ({...prev, affectedRelatives: +e.target.value}))
							}
							min={0}
							max={10}
							className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-red-500/50'
						/>
					</div>

					<div>
						<label className='mb-1.5 block text-xs font-medium text-slate-600'>
							Tuổi phát hiện bệnh (nếu biết)
						</label>
						<input
							type='number'
							value={form.ageOfDiagnosis ?? ''}
							onChange={(e) =>
								setForm((prev) => ({
									...prev,
									ageOfDiagnosis: e.target.value ? +e.target.value : undefined,
								}))
							}
							min={20}
							max={80}
							placeholder='Ví dụ: 50'
							className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-gray-400 outline-none transition-all focus:border-red-500/50'
						/>
					</div>
				</>
			)}
		</div>
	)
}
