import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface Particle {
	element: HTMLDivElement
	x: number
	y: number
	duration: number
	delay: number
}

export const ParticleBackground = () => {
	const containerRef = useRef<HTMLDivElement>(null)
	const particlesRef = useRef<Particle[]>([])

	useEffect(() => {
		if (!containerRef.current) return

		// Create particles
		const particleCount = 30
		const particles: Particle[] = []

		for (let i = 0; i < particleCount; i++) {
			const particle = document.createElement('div')
			particle.className = 'absolute rounded-full bg-slate-300/40'

			// Random size between 2px and 6px
			const size = Math.random() * 4 + 2
			particle.style.width = `${size}px`
			particle.style.height = `${size}px`

			// Random starting position
			const startX = Math.random() * 100
			const startY = Math.random() * 100
			particle.style.left = `${startX}%`
			particle.style.top = `${startY}%`

			containerRef.current.appendChild(particle)

			// Random animation duration and delay
			const duration = Math.random() * 20 + 15 // 15-35 seconds
			const delay = Math.random() * 5

			particles.push({
				element: particle,
				x: startX,
				y: startY,
				duration,
				delay,
			})
		}

		particlesRef.current = particles

		// Animate particles
		particles.forEach((particle) => {
			// Random destination
			const destX = Math.random() * 100
			const destY = Math.random() * 100

			gsap.to(particle.element, {
				left: `${destX}%`,
				top: `${destY}%`,
				duration: particle.duration,
				repeat: -1,
				yoyo: true,
				ease: 'none',
				delay: particle.delay,
			})
		})

		// Cleanup
		return () => {
			particles.forEach((particle) => {
				gsap.killTweensOf(particle.element)
				particle.element.remove()
			})
		}
	}, [])

	return <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden" />
}
