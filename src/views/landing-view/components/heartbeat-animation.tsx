import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export const HeartbeatAnimation = () => {
	const heartRef = useRef<SVGSVGElement>(null)

	useEffect(() => {
		if (!heartRef.current) return

		const el = heartRef.current
		const tl = gsap.timeline({repeat: -1, defaults: {ease: 'power1.inOut'}})

		tl.to(el, {scale: 1.15, duration: 0.1, ease: 'power2.out'})
			.to(el, {scale: 1, duration: 0.1, ease: 'power2.in'})
			.to(el, {scale: 1.08, duration: 0.1, ease: 'power2.out'})
			.to(el, {scale: 1, duration: 0.1, ease: 'power2.in'})
			.to(el, {scale: 1, duration: 0.6, ease: 'none'})

		return () => {
			tl.kill()
		}
	}, [])

	return (
		<div className="relative inline-block">
			{/* Glow effect */}
			<div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-r from-red-500 to-orange-500 opacity-20 blur-2xl" />

			{/* Heart SVG */}
			<svg
				ref={heartRef}
				className="relative h-24 w-24 text-red-500 sm:h-32 sm:w-32"
				fill="currentColor"
				viewBox="0 0 24 24"
			>
				<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
			</svg>
		</div>
	)
}
