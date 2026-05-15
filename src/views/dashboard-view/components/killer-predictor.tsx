import {useTranslation} from 'react-i18next'
import {useHealthDataStore} from '@/store/use-health-data-store'
import {PieChart} from '@/views/shared/d3-charts/pie-chart'

const RECOMMENDATIONS: Record<string, string[]> = {
	smoking: [
		'Bỏ thuốc lá — yếu tố rủi ro #1',
		'Nicotine replacement therapy nếu cần',
		'Quyết tâm bỏ thuốc trong 30 ngày',
	],
	obesity: [
		'Giảm 5-10% cân nặng trong 6 tháng',
		'BMI mục tiêu < 23 (chuẩn châu Á)',
		'Tập cardio 150 phút/tuần',
	],
	highBP: [
		'Giảm muối < 5g/ngày',
		'Tập thể dục đều đặn',
		'Theo dõi huyết áp hàng ngày',
		'Khám tim mạch nếu BP > 140/90',
	],
	highCholesterol: [
		'Giảm mỡ bão hòa (đỏ, đồ chiên)',
		'Tăng omega-3 (cá, hạt chia)',
		'Tăng chất xơ hòa tan',
		'Xem xét statin nếu LDL > 4.1',
	],
	inactivity: [
		'Bắt đầu đi bộ 30 phút/ngày',
		'Tăng dần lên 150 phút/tuần',
		'Kết hợp cardio + resistance training',
	],
	poorSleep: [
		'Ngủ đủ 7-9 giờ mỗi đêm',
		'Tắt thiết bị điện tử trước ngủ 1h',
		'Giữ phòng ngủ tối, mát, yên tĩnh',
	],
	highSugar: [
		'Giảm đường tinh luyện',
		'Kiểm tra HbA1c định kỳ',
		'Ăn low GI foods (gạo lứt, rau xanh)',
	],
	stress: [
		'Tập mindfulness/meditation 10 phút/ngày',
		'Vận động giảm cortisol',
		'Tìm hoạt động giải tỏa stress',
	],
	poorDiet: [
		'Tăng rau củ quả lên 5+ phần/ngày',
		'Hạn chế đồ chế biến sẵn',
		'Nấu ăn tại nhà thường xuyên hơn',
	],
	familyHistory: [
		'Screening sớm hơn平均水平',
		'Kiểm soát nghiêm ngặt các yếu tố rủi ro khác',
		'Kiểm tra lipid panel hàng năm',
	],
}

export function KillerPredictorSection() {
	const {t} = useTranslation()
	const {riskBreakdown, dominantRisk} = useHealthDataStore()

	if (!riskBreakdown || !dominantRisk) return null

	const risk = riskBreakdown[dominantRisk]
	if (!risk) return null

	// Build pie data from all risk contributions
	const pieData = Object.entries(riskBreakdown).map(([_key, val]) => ({
		label: val.label,
		value: Math.round(val.impact * 10),
		color: val.color,
	}))

	const recs = RECOMMENDATIONS[dominantRisk] ?? ['Tham khảo ý kiến bác sĩ tim mạch.']

	return (
		<section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
			<h2 className='mb-4 text-xl font-bold text-slate-900'>{t('dashboard.killer.title')}</h2>

			<div className='flex flex-col gap-6 lg:flex-row lg:items-start'>
				{/* Pie Chart */}
				<div className='flex-shrink-0'>
					<PieChart data={pieData} size={200} innerRadius={60} />
				</div>

				<div className='flex-1'>
					{/* Dominant risk card */}
					<div className='mb-4 rounded-xl border border-red-500/30 bg-red-50 p-4'>
						<p className='text-sm font-bold text-red-600'>
							{t('dashboard.killer.dominantRisk', {risk: risk.label})}
						</p>
						<p className='mt-1 text-xs text-slate-600'>
							Đóng góp <span className='font-bold text-slate-900'>{risk.impact.toFixed(1)}</span> điểm
							rủi ro — cao nhất trong tất cả yếu tố.
						</p>
					</div>

					{/* Why */}
					<div className='mb-4'>
						<h3 className='mb-2 text-sm font-semibold text-slate-800'>{t('dashboard.killer.why')}</h3>
						<p className='text-xs text-slate-600 leading-relaxed'>
							{risk.label} là yếu tố đóng góp lớn nhất vì nó tác động trực tiếp lên nhiều cơ chế:
							tổn thương nội mạc mạch máu, tăng viêm, tăng huyết khối, và thúc đẩy quá trình
							xơ vữa động mạch. Ở người trẻ, yếu tố này có thể đảo ngược nếu can thiệp sớm.
						</p>
					</div>

					{/* Recommendations */}
					<div>
						<h3 className='mb-2 text-sm font-semibold text-slate-800'>
							{t('dashboard.killer.recommendations')}
						</h3>
						<div className='space-y-2'>
							{recs.map((rec, i) => (
								<div key={i} className='flex items-start gap-2'>
									<span className='mt-0.5 text-xs text-green-600'>✓</span>
									<span className='text-xs text-slate-700'>{rec}</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
