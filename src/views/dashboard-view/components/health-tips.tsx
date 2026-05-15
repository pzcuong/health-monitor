import {useAssessmentStore} from '@/store/use-assessment-store'
import {useHealthDataStore} from '@/store/use-health-data-store'

interface Tip {
	icon: string
	title: string
	description: string
	type: 'warning' | 'action' | 'medication' | 'lifestyle' | 'monitoring'
	priority: 'high' | 'medium' | 'low'
}

export function HealthTipsSection() {
	const {demographics, vitals, labs, lifestyle, familyHistory, diet} = useAssessmentStore()
	const {dominantRisk, scores} = useHealthDataStore()

	if (!demographics || !vitals || !labs || !lifestyle || !familyHistory || !diet || !scores) return null

	const tips = generateTips({demographics, vitals, labs, lifestyle, familyHistory, diet, scores, dominantRisk})

	return (
		<section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
			<h2 className='mb-1 text-xl font-bold text-slate-900'>
				🩺 Khuyến nghị sức khỏe
			</h2>
			<p className='mb-6 text-sm text-slate-500'>
				Dựa trên chỉ số của bạn — đây là những điều cần lưu ý
			</p>

			{/* Priority alerts */}
			{tips.filter((t) => t.priority === 'high').length > 0 && (
				<div className='mb-6 space-y-3'>
					<h3 className='text-sm font-semibold text-red-600'>⚠️ Cần chú ý ngay</h3>
					{tips
						.filter((t) => t.priority === 'high')
						.map((tip, i) => (
							<TipCard key={i} tip={tip} />
						))}
				</div>
			)}

			{/* Action items */}
			<div className='mb-6 space-y-3'>
				<h3 className='text-sm font-semibold text-slate-700'>📋 Hành động nên làm</h3>
				{tips
					.filter((t) => t.priority === 'medium')
					.map((tip, i) => (
						<TipCard key={i} tip={tip} />
					))}
			</div>

			{/* Good habits to maintain */}
			{tips.filter((t) => t.priority === 'low').length > 0 && (
				<div className='mb-6 space-y-3'>
					<h3 className='text-sm font-semibold text-green-600'>✅ Duy trì tốt</h3>
					{tips
						.filter((t) => t.priority === 'low')
						.map((tip, i) => (
							<TipCard key={i} tip={tip} />
						))}
				</div>
			)}

			{/* Medication reminder */}
			<MedicationReminders labs={labs} vitals={vitals} lifestyle={lifestyle} />

			{/* General reminders */}
			<GeneralReminders />
		</section>
	)
}

function TipCard({tip}: {tip: Tip}) {
	const typeStyles: Record<string, string> = {
		warning: 'border-l-4 border-l-red-400 bg-red-50',
		action: 'border-l-4 border-l-orange-400 bg-orange-50',
		medication: 'border-l-4 border-l-blue-400 bg-blue-50',
		lifestyle: 'border-l-4 border-l-green-400 bg-green-50',
		monitoring: 'border-l-4 border-l-purple-400 bg-purple-50',
	}

	return (
		<div className={`rounded-lg p-4 ${typeStyles[tip.type]}`}>
			<div className='flex items-start gap-3'>
				<span className='text-lg'>{tip.icon}</span>
				<div>
					<h4 className='text-sm font-bold text-slate-900'>{tip.title}</h4>
					<p className='mt-0.5 text-xs text-slate-600 leading-relaxed'>{tip.description}</p>
				</div>
			</div>
		</div>
	)
}

function MedicationReminders({
	labs,
	vitals,
	lifestyle,
}: {
	labs: {ldl: number; hba1c: number; glucose: number}
	vitals: {systolicBP: number; diastolicBP: number}
	lifestyle: {smokingStatus: string}
}) {
	const reminders: Array<{text: string; urgent: boolean}> = []

	// Blood pressure
	if (vitals.systolicBP >= 140) {
		reminders.push({
			text: 'Huyết áp cao (>140/90). Cần khám bác sĩ xem có cần thuốc hạ áp không (AML, ARB, hoặc ACEi).',
			urgent: true,
		})
	} else if (vitals.systolicBP >= 130) {
		reminders.push({
			text: 'Huyết áp tâm thu 130-139. Giảm muối <5g/ngày, tập thể dục. Theo dõi hàng tuần.',
			urgent: false,
		})
	}

	// Cholesterol
	if (labs.ldl >= 4.1) {
		reminders.push({
			text: 'LDL cao (>4.1). Cần bác sĩ đánh giá xem nên dùng statin không (Atorvastatin/Rosuvastatin).',
			urgent: true,
		})
	} else if (labs.ldl >= 3.4) {
		reminders.push({
			text: 'LDL ranh giới (3.4-4.1). Giảm mỡ bão hòa, tăng chất xơ. Xét nghiệm lại sau 3 tháng.',
			urgent: false,
		})
	}

	// Blood sugar
	if (labs.hba1c >= 6.5) {
		reminders.push({
			text: 'HbA1c ≥6.5% — có thể tiểu đường. Cần bác sĩ nội tiết, có thể cần Metformin.',
			urgent: true,
		})
	} else if (labs.hba1c >= 5.7) {
		reminders.push({
			text: 'HbA1c 5.7-6.4% (tiền tiểu đường). Tập thể dục 150 phút/tuần, giảm tinh bột trắng.',
			urgent: false,
		})
	}

	// Smoking cessation
	if (lifestyle.smokingStatus === 'current') {
		reminders.push({
			text: 'Bỏ thuốc lá là can thiệp đơn giản nhất giảm rủi ro tim mạch 50%. Hỏi bác sĩ về nicotine replacement hoặc varenicline.',
			urgent: true,
		})
	}

	if (reminders.length === 0) {
		return (
			<div className='rounded-lg border border-green-200 bg-green-50 p-4'>
				<p className='text-sm font-medium text-green-700'>
					🎉 Các chỉ số sinh tồn và xét nghiệm đều trong khoảng tốt. Tiếp tục duy trì!
				</p>
			</div>
		)
	}

	return (
		<div className='mt-6 space-y-3'>
			<h3 className='text-sm font-semibold text-blue-600'>💊 Nhắc nhở y tế</h3>
			{reminders.map((r, i) => (
				<div
					key={i}
					className={`rounded-lg border p-3 ${
						r.urgent ? 'border-red-200 bg-red-50' : 'border-blue-200 bg-blue-50'
					}`}
				>
					<p className={`text-xs leading-relaxed ${r.urgent ? 'text-red-700' : 'text-blue-700'}`}>
						{r.text}
					</p>
				</div>
			))}
		</div>
	)
}

function GeneralReminders() {
	return (
		<div className='mt-6 rounded-xl bg-gradient-to-r from-red-50 to-orange-50 p-4'>
			<h3 className='mb-3 text-sm font-semibold text-slate-700'>🕐 Lịch nhắc nhở hàng ngày</h3>
			<div className='grid gap-2 sm:grid-cols-2'>
				<ReminderItem time='07:00' text='Đo huyết áp buổi sáng (nghỉ 5 phút trước khi đo)' />
				<ReminderItem time='08:00' text='Uống thuốc (nếu có toa từ bác sĩ)' />
				<ReminderItem time='12:00' text='Ăn trưa — nhớ ăn rau xanh, hạn chế muối' />
				<ReminderItem time='17:00' text='Tập thể dục 30 phút (đi bộ, chạy, đạp xe)' />
				<ReminderItem time='21:00' text='Thư giãn trước khi ngủ — tắt điện thoại' />
				<ReminderItem time='22:00' text='Ngủ đủ 7-8 tiếng — đặt báo thức thức dậy' />
			</div>
		</div>
	)
}

function ReminderItem({time, text}: {time: string; text: string}) {
	return (
		<div className='flex items-start gap-2 rounded-lg bg-white/70 p-2.5'>
			<span className='flex-shrink-0 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-600'>
				{time}
			</span>
			<span className='text-xs text-slate-600'>{text}</span>
		</div>
	)
}

function generateTips(data: {
	demographics: {age: number; sex: string; height: number; weight: number; waist: number}
	vitals: {systolicBP: number; diastolicBP: number; restingHR: number}
	labs: {totalCholesterol: number; ldl: number; hdl: number; glucose: number; hba1c: number}
	lifestyle: {smokingStatus: string; sleepHours: number; stressLevel: number; exerciseFrequency: string; alcoholFrequency: string}
	familyHistory: {prematureCVD: boolean}
	diet: {saltIntake: string; fruitVegServings: number; processedFoodFrequency: string}
	scores: {heartAge: number; vesselAge: number; metabolicAge: number; inflammationScore: number}
	dominantRisk: string | null
}): Tip[] {
	const tips: Tip[] = []
	const {demographics, vitals, labs, lifestyle, familyHistory, diet, scores} = data
	const bmi = demographics.weight / ((demographics.height / 100) ** 2)

	// HIGH PRIORITY

	if (lifestyle.smokingStatus === 'current') {
		tips.push({
			icon: '🚬',
			title: 'Bỏ thuốc lá — ưu tiên số 1',
			description: `Hút thuốc làm già mạch máu +${Math.round(scores.vesselAge - demographics.age)} năm. Bỏ thuốc giảm 50% rủi ro tim mạch trong 1 năm đầu. Liên hệ 1800123 (quốc gia) hoặc hỏi bác sĩ về varenicline.`,
			type: 'warning',
			priority: 'high',
		})
	}

	if (vitals.systolicBP >= 140) {
		tips.push({
			icon: '🩸',
			title: 'Huyết áp cao — cần kiểm soát',
			description: `Huyết áp tâm thu ${vitals.systolicBP} mmHg vượt ngưỡng 140. Mục tiêu: <130 mmHg. Giảm muối, tập thể dục, khám bác sĩ để được kê thuốc.`,
			type: 'warning',
			priority: 'high',
		})
	}

	if (labs.ldl >= 4.1) {
		tips.push({
			icon: '🫀',
			title: 'Cholesterol xấu cao',
			description: `LDL ${labs.ldl.toFixed(1)} mmol/L — đang tích tụ plaque trong mạch máu. Giảm mỡ động vật, tăng omega-3, có thể cần statin.`,
			type: 'warning',
			priority: 'high',
		})
	}

	if (labs.hba1c >= 6.5) {
		tips.push({
			icon: '🍬',
			title: 'Tiểu đường type 2',
			description: `HbA1c ${labs.hba1c}% vượt ngưỡng tiểu đường. Cần nội tiết, kiểm soát đường huyết mục tiêu HbA1c <7%.`,
			type: 'warning',
			priority: 'high',
		})
	}

	if (familyHistory.prematureCVD) {
		tips.push({
			icon: '👨‍👩‍👧',
			title: 'Tiền sử gia đình — kiểm soát chặt hơn',
			description: 'Có người thân bị bệnh tim sớm. Bạn cần kiểm soát các yếu tố rủi ro khắt hơn平均水平. Khám tim mạch định kỳ hàng năm.',
			type: 'warning',
			priority: 'high',
		})
	}

	// MEDIUM PRIORITY

	if (bmi >= 25) {
		tips.push({
			icon: '⚖️',
			title: `BMI ${bmi.toFixed(1)} — giảm cân`,
			description: `Mục tiêu giảm 5-10% cân nặng trong 6 tháng. BMI lý tưởng cho người Việt: 18.5-23. Mỗi giảm 1kg giảm huyết áp ~1 mmHg.`,
			type: 'action',
			priority: 'medium',
		})
	}

	if (lifestyle.exerciseFrequency === 'none' || lifestyle.exerciseFrequency === '1-2') {
		tips.push({
			icon: '🏃',
			title: 'Tăng cường vận động',
			description: 'Mục tiêu: 150 phút cardio/tuần + 2 buổi resistance training. Bắt đầu bằng đi bộ 30 phút/ngày. Mỗi bước đi đều giúp tim khỏe hơn.',
			type: 'lifestyle',
			priority: 'medium',
		})
	}

	if (lifestyle.sleepHours < 6) {
		tips.push({
			icon: '😴',
			title: `Chỉ ngủ ${lifestyle.sleepHours}h — quá ít`,
			description: 'Ngủ <6h tăng cortisol, tăng huyết áp, tăng kháng insulin. Mục tiêu 7-9h. Thử: tắt screen 1h trước ngủ, phòng tối, mát (18-22°C).',
			type: 'lifestyle',
			priority: 'medium',
		})
	} else if (lifestyle.sleepHours > 9) {
		tips.push({
			icon: '😴',
			title: `Ngủ ${lifestyle.sleepHours}h — hơi nhiều`,
			description: 'Ngủ >9h có thể liên quan bệnh tiềm ẩn. Kiểm tra chất lượng giấc ngủ, xem có sleep apnea không.',
			type: 'lifestyle',
			priority: 'medium',
		})
	}

	if (lifestyle.stressLevel >= 4) {
		tips.push({
			icon: '🧘',
			title: 'Căng thẳng mức cao',
			description: 'Stress mãn tính tăng cortisol → tăng huyết áp → tổn thương mạch máu. Thử: meditation 10 phút/ngày, deep breathing (4-7-8), hoặc yoga.',
			type: 'lifestyle',
			priority: 'medium',
		})
	}

	if (diet.saltIntake === 'high') {
		tips.push({
			icon: '🧂',
			title: 'Giảm muối xuống <5g/ngày',
			description: '1 thìa canh muối ≈ 6g. Muối nhiều → giữ nước → tăng huyết áp. Thay bằng gia vị thảo mộc, chanh, tỏi.',
			type: 'action',
			priority: 'medium',
		})
	}

	if (diet.fruitVegServings < 3) {
		tips.push({
			icon: '🥗',
			title: 'Ăn thêm rau củ quả',
			description: `Hiện chỉ ${diet.fruitVegServings} phần/ngày. Khuyến nghị: 5+ phần. Mỗi phần thêm giảm 5% rủi ro tim mạch.`,
			type: 'lifestyle',
			priority: 'medium',
		})
	}

	if (diet.processedFoodFrequency === 'daily' || diet.processedFoodFrequency === 'frequent') {
		tips.push({
			icon: '🌭',
			title: 'Giảm thức ăn chế biến sẵn',
			description: 'Đồ chế biến sẵn chứa nhiều muối, đường, trans fat, preservatives — tất cả đều hại tim mạch. Nấu ăn tại nhà khi có thể.',
			type: 'action',
			priority: 'medium',
		})
	}

	if (labs.glucose >= 5.6 && labs.hba1c < 6.5) {
		tips.push({
			icon: '🩸',
			title: 'Đường huyết lúc đói cao',
			description: `Glucose ${labs.glucose.toFixed(1)} mmol/L (tiền tiểu đường). Giảm tinh bột trắng, tăng fiber, tập thể dục sau ăn 30 phút.`,
			type: 'action',
			priority: 'medium',
		})
	}

	if (labs.hdl < 1.0) {
		tips.push({
			icon: '💪',
			title: 'HDL thấp — tăng cholesterol tốt',
			description: `HDL ${labs.hdl.toFixed(1)} mmol/L (nên >1.0). Tập cardio, ăn omega-3 (cá hồi, hạt chia), uống rượu vừa phải hoặc không uống.`,
			type: 'action',
			priority: 'medium',
		})
	}

	// MONITORING
	tips.push({
		icon: '📅',
		title: 'Lịch kiểm tra định kỳ',
		description: 'Huyết áp: mỗi tuần. Mỡ máu (lipid panel): mỗi 6 tháng. HbA1c: mỗi 3 tháng (nếu tiền tiểu đường). Khám tổng quát tim mạch: hàng năm.',
		type: 'monitoring',
		priority: 'medium',
	})

	// LOW PRIORITY — positive reinforcement
	if (bmi >= 18.5 && bmi < 23) {
		tips.push({
			icon: '✨',
			title: 'BMI lý tưởng',
			description: `BMI ${bmi.toFixed(1)} trong khoảng khỏe mạnh cho người châu Á. Duy trì!`,
			type: 'lifestyle',
			priority: 'low',
		})
	}

	if (lifestyle.exerciseFrequency === '5+') {
		tips.push({
			icon: '🏋️',
			title: 'Vận động xuất sắc',
			description: '5+ buổi/tuần — tim bạn đang được bảo vệ tốt. Tiếp tục!',
			type: 'lifestyle',
			priority: 'low',
		})
	}

	if (lifestyle.sleepHours >= 7 && lifestyle.sleepHours <= 9) {
		tips.push({
			icon: '😴',
			title: 'Giấc ngủ tốt',
			description: `${lifestyle.sleepHours} tiếng/ngày — đủ để cơ thể phục hồi. Giữ nguyên!`,
			type: 'lifestyle',
			priority: 'low',
		})
	}

	if (lifestyle.smokingStatus === 'never') {
		tips.push({
			icon: '🫁',
			title: 'Không hút thuốc',
			description: 'Lựa chọn tuyệt vời. Phổi và mạch máu đang cảm ơn bạn!',
			type: 'lifestyle',
			priority: 'low',
		})
	}

	return tips
}
