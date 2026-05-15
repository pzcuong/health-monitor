import {useRef, useEffect} from 'react'
import {useTranslation} from 'react-i18next'
import gsap from 'gsap'

const CASCADE_CHAINS = [
	{
		id: 'sleep',
		title: 'Thiếu ngủ',
		nodes: [
			{id: 's1', label: 'Ngủ <6h', desc: 'Cortisol tăng cao'},
			{id: 's2', label: 'Cortisol ↑', desc: 'Stress hormone'},
			{id: 's3', label: 'Kháng insulin', desc: 'Cells không hấp thu glucose'},
			{id: 's4', label: 'Mỡ nội tạng ↑', desc: 'Tích mỡ quanh bụng'},
			{id: 's5', label: 'Rối loạn nội mạc', desc: 'Thành mạch bị tổn thương'},
			{id: 's6', label: 'Xơ vữa động mạch', desc: 'Plaque tích tụ'},
		],
	},
	{
		id: 'smoking',
		title: 'Hút thuốc',
		nodes: [
			{id: 'm1', label: 'Thuốc lá', desc: 'Nicotine + 7000 chất độc'},
			{id: 'm2', label: 'Tổn thương nội mạc', desc: 'Thành mạch bị phá hủy'},
			{id: 'm3', label: 'LDL oxy hóa ↑', desc: 'Cholesterol xấu bị oxy hóa'},
			{id: 'm4', label: 'Viêm mãn tính', desc: 'Hệ miễn dịch phản ứng'},
			{id: 'm5', label: 'Plaque phát triển', desc: 'Tích tụ trong mạch'},
			{id: 'm6', label: 'Huyết khối', desc: 'Nguy cơ tắc mạch'},
		],
	},
	{
		id: 'sedentary',
		title: 'Ít vận động',
		nodes: [
			{id: 'd1', label: 'Sedentary', desc: 'Ngồi >8h/ngày'},
			{id: 'd2', label: 'HDL giảm', desc: 'Cholesterol tốt giảm'},
			{id: 'd3', label: 'Triglyceride ↑', desc: 'Mỡ máu tăng'},
			{id: 'd4', label: 'Đàn hồi mạch ↓', desc: 'Mạch máu cứng lại'},
			{id: 'd5', label: 'Insulin resistance', desc: 'Tiền tiểu đường'},
			{id: 'd6', label: 'Huyết áp tăng', desc: 'Tim phải hoạt động mạnh hơn'},
		],
	},
]

export function HiddenDamageSection() {
	const {t} = useTranslation()
	const containerRef = useRef<HTMLDivElement>(null)
	const chainRefs = useRef<Map<string, HTMLDivElement>>(new Map())

	useEffect(() => {
		if (!containerRef.current) return

		// Animate the first chain on load
		const animateChain = (chainId: string) => {
			const el = chainRefs.current.get(chainId)
			if (!el) return

			const nodes = el.querySelectorAll('.cascade-node')
			const arrows = el.querySelectorAll('.cascade-arrow')

			gsap.fromTo(
				nodes,
				{opacity: 0, scale: 0.5, y: 10},
				{
					opacity: 1,
					scale: 1,
					y: 0,
					duration: 0.4,
					stagger: 0.3,
					ease: 'back.out(1.7)',
				},
			)

			gsap.fromTo(
				arrows,
				{opacity: 0, scaleX: 0},
				{
					opacity: 1,
					scaleX: 1,
					duration: 0.3,
					stagger: 0.3,
					ease: 'power2.out',
				},
			)
		}

		// Animate all chains
		CASCADE_CHAINS.forEach((chain, i) => {
			setTimeout(() => animateChain(chain.id), i * 500)
		})
	}, [])

	return (
		<section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
			<h2 className='mb-2 text-xl font-bold text-slate-900'>{t('dashboard.hiddenDamage.title')}</h2>
			<p className='mb-6 text-xs text-slate-600'>{t('dashboard.hiddenDamage.subtitle')}</p>

			<div ref={containerRef} className='space-y-8'>
				{CASCADE_CHAINS.map((chain) => (
					<div key={chain.id} className='rounded-xl border border-gray-200 bg-gray-50 p-4'>
						<h3 className='mb-3 text-sm font-bold text-orange-600'>{chain.title}</h3>
						<div
							ref={(el) => {
								if (el) chainRefs.current.set(chain.id, el)
							}}
							className='flex flex-wrap items-center gap-1'
						>
							{chain.nodes.map((node, i) => (
								<div key={node.id} className='flex items-center'>
									<div className='cascade-node rounded-lg border border-gray-300 bg-white px-3 py-2 text-center shadow-sm'>
										<p className='text-xs font-bold text-slate-900'>{node.label}</p>
										<p className='text-[9px] text-slate-500'>{node.desc}</p>
									</div>
									{i < chain.nodes.length - 1 && (
										<span className='cascade-arrow mx-1 text-lg text-slate-400'>→</span>
									)}
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</section>
	)
}
