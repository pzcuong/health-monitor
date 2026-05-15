import {useRef, useEffect} from 'react'
import * as d3 from 'd3'
import {CHART_COLORS} from '@/constants/chart-colors.constants'

interface CircularGaugeProps {
	value: number
	max?: number
	size?: number
	strokeWidth?: number
	label?: string
	subLabel?: string
}

export function CircularGauge({
	value,
	max = 100,
	size = 120,
	strokeWidth = 10,
	label,
	subLabel,
}: CircularGaugeProps) {
	const svgRef = useRef<SVGSVGElement>(null)

	const getColor = (v: number) => {
		const pct = (v / max) * 100
		if (pct >= 80) return CHART_COLORS.excellent
		if (pct >= 60) return CHART_COLORS.good
		if (pct >= 40) return CHART_COLORS.moderate
		if (pct >= 20) return CHART_COLORS.poor
		return CHART_COLORS.critical
	}

	useEffect(() => {
		if (!svgRef.current) return

		const svg = d3.select(svgRef.current)
		svg.selectAll('*').remove()

		const radius = (size - strokeWidth) / 2
		const center = size / 2

		const g = svg.append('g').attr('transform', `translate(${center}, ${center})`)

		// Background arc
		const arc = d3.arc<{
			innerRadius: number
			outerRadius: number
			startAngle: number
			endAngle: number
		}>()
		const bgArc = {innerRadius: radius - strokeWidth, outerRadius: radius, startAngle: 0, endAngle: 2 * Math.PI}
		g.append('path')
			.attr('d', arc(bgArc)!)
			.attr('fill', '#f1f5f9')

		// Value arc
		const angle = (value / max) * 2 * Math.PI
		const valueArc = {
			innerRadius: radius - strokeWidth,
			outerRadius: radius,
			startAngle: 0,
			endAngle: angle,
		}

		g.append('path')
			.attr('d', arc(valueArc)!)
			.attr('fill', getColor(value))
			.attr('opacity', 0)
			.transition()
			.duration(1500)
			.ease(d3.easeCubicOut)
			.attr('opacity', 1)
			.attrTween('d', function () {
				const i = d3.interpolate({endAngle: 0}, {endAngle: angle})
				return (t: number) => arc({...valueArc, endAngle: i(t).endAngle})!
			})

		// Center text
		g.append('text')
			.attr('text-anchor', 'middle')
			.attr('dy', '-0.2em')
			.attr('fill', '#0f172a')
			.attr('font-size', '1.2em')
			.attr('font-weight', 'bold')
			.text(Math.round(value))
	}, [value, max, size, strokeWidth])

	return (
		<div className='flex flex-col items-center'>
			<svg ref={svgRef} width={size} height={size} />
			{label && (
				<span className='mt-1 text-xs font-medium text-slate-300'>{label}</span>
			)}
			{subLabel && (
				<span className='text-[10px] text-slate-500'>{subLabel}</span>
			)}
		</div>
	)
}
