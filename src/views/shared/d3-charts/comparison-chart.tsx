import {useRef, useEffect} from 'react'
import * as d3 from 'd3'
import {CHART_COLORS} from '@/constants/chart-colors.constants'

interface ComparisonChartProps {
	data: {
		chronological: number
		heart: number
		vessel: number
		metabolic: number
	}
	width?: number
	height?: number
}

export function ComparisonChart({
	data,
	width = 500,
	height = 220,
}: ComparisonChartProps) {
	const svgRef = useRef<SVGSVGElement>(null)

	useEffect(() => {
		if (!svgRef.current) return

		const margin = {top: 10, right: 30, bottom: 30, left: 120}
		const w = width - margin.left - margin.right
		const h = height - margin.top - margin.bottom

		const svg = d3.select(svgRef.current)
		svg.selectAll('*').remove()

		const g = svg.append('g').attr('transform', `translate(${margin.left}, ${margin.top})`)

		const bars = [
			{label: 'Tuổi thật', value: data.chronological, color: CHART_COLORS.chronological},
			{label: 'Tuổi tim', value: data.heart, color: CHART_COLORS.heart},
			{label: 'Tuổi mạch', value: data.vessel, color: CHART_COLORS.vessel},
			{label: 'Tuổi chuyển hóa', value: data.metabolic, color: CHART_COLORS.metabolic},
		]

		const xScale = d3
			.scaleLinear()
			.domain([0, Math.max(...bars.map((b) => b.value)) * 1.2])
			.range([0, w])

		const yScale = d3
			.scaleBand()
			.domain(bars.map((b) => b.label))
			.range([0, h])
			.padding(0.3)

		// Grid
		g.append('g')
			.call(
				d3
					.axisBottom(xScale)
					.ticks(5)
					.tickSize(h)
					.tickFormat(() => ''),
			)
			.call((g) => g.select('.domain').remove())
			.call((g) => g.selectAll('.tick line').attr('stroke', '#e2e8f0'))

		// Bars
		g.selectAll('.bar')
			.data(bars)
			.enter()
			.append('rect')
			.attr('y', (d) => yScale(d.label)!)
			.attr('x', 0)
			.attr('height', yScale.bandwidth())
			.attr('rx', 4)
			.attr('fill', (d) => d.color)
			.attr('opacity', 0.85)
			.attr('width', 0)
			.transition()
			.duration(1200)
			.ease(d3.easeCubicOut)
			.attr('width', (d) => xScale(d.value))

		// Labels
		g.selectAll('.label')
			.data(bars)
			.enter()
			.append('text')
			.attr('x', -8)
			.attr('y', (d) => yScale(d.label)! + yScale.bandwidth() / 2)
			.attr('text-anchor', 'end')
			.attr('dominant-baseline', 'middle')
			.attr('fill', '#334155')
			.attr('font-size', '12px')
			.text((d) => d.label)

		// Value labels
		g.selectAll('.value')
			.data(bars)
			.enter()
			.append('text')
			.attr('x', (d) => xScale(d.value) + 6)
			.attr('y', (d) => yScale(d.label)! + yScale.bandwidth() / 2)
			.attr('dominant-baseline', 'middle')
			.attr('fill', '#0f172a')
			.attr('font-size', '12px')
			.attr('font-weight', 'bold')
			.attr('opacity', 0)
			.text((d) => `${d.value} tuổi`)
			.transition()
			.delay(800)
			.duration(400)
			.attr('opacity', 1)

		// X axis
		g.append('g')
			.attr('transform', `translate(0, ${h})`)
			.call(d3.axisBottom(xScale).ticks(5).tickFormat((d) => `${d}`))
			.call((g) => g.select('.domain').attr('stroke', '#cbd5e1'))
			.call((g) => g.selectAll('.tick text').attr('fill', '#64748b').attr('font-size', '10px'))
	}, [data, width, height])

	return <svg ref={svgRef} width={width} height={height} className='w-full' />
}
