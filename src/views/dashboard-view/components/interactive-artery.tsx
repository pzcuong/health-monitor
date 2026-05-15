import {useRef, useEffect} from 'react'
import {useTranslation} from 'react-i18next'
import gsap from 'gsap'
import {useUIStore} from '@/store/use-ui-store'

export function InteractiveArtery() {
	const {t} = useTranslation()
	const {arterySliders, setArterySlider} = useUIStore()
	const arteryRef = useRef<SVGSVGElement>(null)

	// Calculate plaque level 0-100
	const plaqueLevel =
		(arterySliders.smoking * 0.3 +
			arterySliders.ldl * 0.25 +
			arterySliders.bmi * 0.2 +
			arterySliders.bp * 0.25)

	// Calculate wall thickness
	const wallThickness = 8 + plaqueLevel * 0.15
	const lumenRadius = Math.max(40 - plaqueLevel * 0.3, 15)

	useEffect(() => {
		if (!arteryRef.current) return

		// Animate blood flow particles
		const particles = arteryRef.current.querySelectorAll('.blood-particle')
		particles.forEach((p, i) => {
			gsap.to(p, {
				opacity: 0.3 + Math.random() * 0.7,
				duration: 0.5 + Math.random() * 1,
				repeat: -1,
				yoyo: true,
				delay: i * 0.2,
			})
		})

		return () => {
			gsap.killTweensOf(particles)
		}
	}, [])

	useEffect(() => {
		if (!arteryRef.current) return

		// Animate plaque build-up
		const plaque = arteryRef.current.querySelector('.plaque-layer')
		if (plaque) {
			gsap.to(plaque, {
				opacity: plaqueLevel / 100,
				duration: 0.5,
				ease: 'power2.out',
			})
		}

		const wall = arteryRef.current.querySelector('.artery-wall')
		if (wall) {
			gsap.to(wall, {
				strokeWidth: wallThickness,
				duration: 0.5,
				ease: 'power2.out',
			})
		}
	}, [plaqueLevel, wallThickness])

	return (
		<section className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
			<h2 className='mb-2 text-xl font-bold text-slate-900'>{t('dashboard.artery.title')}</h2>
			<p className='mb-6 text-xs text-slate-600'>{t('dashboard.artery.description')}</p>

			<div className='flex flex-col gap-6 lg:flex-row lg:items-center'>
				{/* Artery SVG */}
				<div className='flex-1'>
					<svg
						ref={arteryRef}
						viewBox='0 0 200 200'
						className='mx-auto w-full max-w-[250px]'
					>
						{/* Outer wall */}
						<circle
							className='artery-wall'
							cx='100'
							cy='100'
							r={60}
							fill='none'
							stroke='#78350f'
							strokeWidth={wallThickness}
							opacity={0.3}
						/>

						{/* Plaque layer */}
						<circle
							className='plaque-layer'
							cx='100'
							cy='100'
							r={55}
							fill='none'
							stroke='#fbbf24'
							strokeWidth={12}
							opacity={plaqueLevel / 100}
						/>

						{/* Inner lumen */}
						<circle cx='100' cy='100' r={lumenRadius} fill='#991b1b' opacity={0.6} />

						{/* Blood flow particles */}
						{Array.from({length: 8}).map((_, i) => {
							const angle = (i / 8) * Math.PI * 2
							const r = lumenRadius * 0.6
							return (
								<circle
									key={i}
									className='blood-particle'
									cx={100 + Math.cos(angle) * r}
									cy={100 + Math.sin(angle) * r}
									r={3}
									fill='#ef4444'
									opacity={0.5}
								/>
							)
						})}

						{/* Center label */}
						<text
							x='100'
							y='100'
							textAnchor='middle'
							dominantBaseline='middle'
							fill='white'
							fontSize='11'
							fontWeight='bold'
						>
							{plaqueLevel < 30
								? t('dashboard.artery.healthy')
								: plaqueLevel < 60
									? t('dashboard.artery.moderate')
									: t('dashboard.artery.severe')}
						</text>
					</svg>
				</div>

				{/* Sliders */}
				<div className='flex-1 space-y-4'>
					<ArterySlider
						label={t('dashboard.artery.smoking')}
						value={arterySliders.smoking}
						onChange={(v) => setArterySlider('smoking', v)}
						color='red'
					/>
					<ArterySlider
						label={t('dashboard.artery.ldl')}
						value={arterySliders.ldl}
						onChange={(v) => setArterySlider('ldl', v)}
						color='orange'
					/>
					<ArterySlider
						label={t('dashboard.artery.bmi')}
						value={arterySliders.bmi}
						onChange={(v) => setArterySlider('bmi', v)}
						color='yellow'
					/>
					<ArterySlider
						label={t('dashboard.artery.bp')}
						value={arterySliders.bp}
						onChange={(v) => setArterySlider('bp', v)}
						color='red'
					/>
				</div>
			</div>
		</section>
	)
}

function ArterySlider({
	label,
	value,
	onChange,
	color,
}: {
	label: string
	value: number
	onChange: (v: number) => void
	color: string
}) {
	const colorMap: Record<string, string> = {
		red: 'accent-red-500',
		orange: 'accent-orange-500',
		yellow: 'accent-yellow-500',
	}

	return (
		<div>
			<div className='mb-1 flex justify-between text-xs'>
				<span className='text-slate-600'>{label}</span>
				<span className='font-bold text-slate-900'>{value}%</span>
			</div>
			<input
				type='range'
				min={0}
				max={100}
				value={value}
				onChange={(e) => onChange(+e.target.value)}
				className={`w-full cursor-pointer ${colorMap[color] ?? 'accent-red-500'}`}
			/>
		</div>
	)
}
