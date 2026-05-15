import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { HeartbeatAnimation } from './components/heartbeat-animation'
import { ParticleBackground } from './components/particle-background'

const LandingView = () => {
	const heroRef = useRef<HTMLDivElement>(null)
	const titleRef = useRef<HTMLHeadingElement>(null)
	const subtitleRef = useRef<HTMLParagraphElement>(null)
	const taglineRef = useRef<HTMLParagraphElement>(null)
	const ctaRef = useRef<HTMLDivElement>(null)
	const cardsRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const ctx = gsap.context(() => {
			const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

			tl.from(titleRef.current, {
				opacity: 0,
				y: -50,
				duration: 1,
			})
				.from(
					taglineRef.current,
					{
						opacity: 0,
						y: -30,
						duration: 0.8,
					},
					'-=0.6'
				)
				.from(
					subtitleRef.current,
					{
						opacity: 0,
						y: -30,
						duration: 0.8,
					},
					'-=0.6'
				)
				.from(
					ctaRef.current,
					{
						opacity: 0,
						y: 30,
						duration: 0.8,
					},
					'-=0.6'
				)
				.from(
					'.feature-card',
					{
						opacity: 0,
						y: 50,
						duration: 0.8,
						stagger: 0.2,
					},
					'-=0.4'
				)
		}, heroRef)

		return () => ctx.revert()
	}, [])

	return (
		<div ref={heroRef} className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
			{/* Particle Background */}
			<ParticleBackground />

			{/* Main Content */}
			<div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-20">
				{/* Hero Section */}
				<div className="mx-auto max-w-4xl text-center">
					{/* Heart Animation */}
					<div className="mb-8 flex justify-center">
						<HeartbeatAnimation />
					</div>

					{/* App Name */}
					<h1
						ref={titleRef}
						className="mb-4 bg-gradient-to-r from-red-500 via-red-600 to-orange-500 bg-clip-text text-5xl font-bold text-transparent sm:text-6xl md:text-7xl lg:text-8xl"
					>
						FutureMe Heart
					</h1>

					{/* Tagline */}
					<p
						ref={taglineRef}
						className="mb-3 text-xl font-medium text-red-600 sm:text-2xl md:text-3xl"
					>
						Đón đọc tương lai sức khỏe tim mạch của bạn
					</p>

					{/* Subtitle */}
					<p
						ref={subtitleRef}
						className="mb-8 text-lg text-slate-600 sm:text-xl md:text-2xl"
					>
						Biết trước rủi ro. Thay đổi ngay hôm nay.
					</p>

					{/* CTA Button */}
					<div ref={ctaRef} className="mb-16">
						<Link
							to="/assessment"
							className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-red-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-red-500/50 sm:text-xl"
						>
							Bắt đầu đánh giá ngay
							<svg
								className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M13 7l5 5m0 0l-5 5m5-5H6"
								/>
							</svg>
						</Link>
					</div>
				</div>

				{/* Feature Cards */}
				<div ref={cardsRef} className="mx-auto grid w-full max-w-6xl gap-6 sm:grid-cols-3">
					{/* Assessment Card */}
					<div className="feature-card group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/15">
						<div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
							<svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
								/>
							</svg>
						</div>
						<h3 className="mb-2 text-xl font-bold text-slate-900">Đánh giá rủi ro</h3>
						<p className="text-slate-600">
							Phân tích toàn diện các yếu tố rủi ro tim mạch dựa trên chỉ số huyết áp, mỡ máu và
							lối sống
						</p>
					</div>

					{/* Projection Card */}
					<div className="feature-card group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/15">
						<div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
							<svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
								/>
							</svg>
						</div>
						<h3 className="mb-2 text-xl font-bold text-slate-900">Dự báo tương lai</h3>
						<p className="text-slate-600">
							Mô phỏng trajectories sức khỏe tim mạch 10-20 năm tới dựa trên dữ liệu khoa học
							học
						</p>
					</div>

					{/* Artery Simulation Card */}
					<div className="feature-card group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/15">
						<div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-pink-500 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
							<svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
								/>
							</svg>
						</div>
						<h3 className="mb-2 text-xl font-bold text-slate-900">Mô phỏng động mạch</h3>
						<p className="text-slate-600">
							Trực quan hóa quá trình xơ vữa động mạch và tác động của các can thiệp y tế
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default LandingView
