import {useRef, useEffect} from 'react'
import * as d3 from 'd3'

interface StackedBarChartProps {
	data: Array<{
		factor: string
		impact: number
		color: string
	}>
	width?: number
	height?: number
}

export function StackedBarChart({
	data,
	width = 500,
	height = 280,
}: StackedBarChartProps) {
	const svgRef = useRef<SVGSVGElement>(null)

	const sorted = [...data].sort((a, b) => b.impact - a.impact)

	useEffect(() => {
		if (!svgRef.current || !sorted.length) return

		const margin = {top: 10, right: 30, bottom: 30, left: 120}
		const w = width - margin.left - margin.right
		const h = height - margin.top - margin.bottom

		const svg = d3.select(svgRef.current)
		svg.selectAll('*').remove()

		const g = svg.append('g').attr('transform', `translate(${margin.left}, ${margin.top})`)

		const xScale = d3
			.scaleLinear()
			.domain([0, Math.max(...sorted.map((d) => d.impact)) * 1.2])
			.range([0, w])

		const yScale = d3
			.scaleBand()
			.domain(sorted.map((d) => d.factor))
			.range([0, h])
			.padding(0.25)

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
			.data(sorted)
			.enter()
			.append('rect')
			.attr('y', (d) => yScale(d.factor)!)
			.attr('x', 0)
			.attr('height', yScale.bandwidth())
			.attr('rx', 4)
			.attr('fill', (d) => d.color)
			.attr('opacity', 0.8)
			.attr('width', 0)
			.transition()
			.duration(1000)
			.delay((_, i) => i * 80)
			.ease(d3.easeCubicOut)
			.attr('width', (d) => xScale(d.impact))

		// Labels
		g.selectAll('.label')
			.data(sorted)
			.enter()
			.append('text')
			.attr('x', -8)
			.attr('y', (d) => yScale(d.factor)! + yScale.bandwidth() / 2)
			.attr('text-anchor', 'end')
			.attr('dominant-baseline', 'middle')
			.attr('fill', '#334155')
			.attr('font-size', '11px')
			.text((d) => d.factor)

		// Value labels
		g.selectAll('.value')
			.data(sorted)
			.enter()
			.append('text')
			.attr('x', (d) => xScale(d.impact) + 6)
			.attr('y', (d) => yScale(d.factor)! + yScale.bandwidth() / 2)
			.attr('dominant-baseline', 'middle')
			.attr('fill', '#0f172a')
			.attr('font-size', '11px')
			.attr('font-weight', 'bold')
			.attr('opacity', 0)
			.text((d) => `+${d.impact.toFixed(1)}`)
			.transition()
			.delay((_, i) => 600 + i * 80)
			.duration(400)
			.attr('opacity', 1)

		// X axis
		g.append('g')
			.attr('transform', `translate(0, ${h})`)
			.call(d3.axisBottom(xScale).ticks(5))
			.call((g) => g.select('.domain').attr('stroke', '#cbd5e1'))
			.call((g) => g.selectAll('.tick text').attr('fill', '#64748b').attr('font-size', '10px'))
	}, [sorted, width, height])

	return <svg ref={svgRef} width={width} height={height} className='w-full' />
}
