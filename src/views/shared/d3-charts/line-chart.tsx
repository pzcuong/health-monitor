import {useRef, useEffect} from 'react'
import * as d3 from 'd3'
import {CHART_COLORS} from '@/constants/chart-colors.constants'

interface ProjectionChartProps {
	noChange: Array<{age: number; risk: number; confidenceInterval: [number, number]}>
	improved: Array<{age: number; risk: number; confidenceInterval: [number, number]}>
	milestones: Array<{age: number; condition: string; scenario: string}>
	width?: number
	height?: number
	showImproved?: boolean
}

export function ProjectionChart({
	noChange,
	improved,
	milestones,
	width = 700,
	height = 350,
	showImproved = true,
}: ProjectionChartProps) {
	const svgRef = useRef<SVGSVGElement>(null)

	useEffect(() => {
		if (!svgRef.current || !noChange.length) return

		const margin = {top: 20, right: 30, bottom: 40, left: 50}
		const w = width - margin.left - margin.right
		const h = height - margin.top - margin.bottom

		const svg = d3.select(svgRef.current)
		svg.selectAll('*').remove()

		const g = svg.append('g').attr('transform', `translate(${margin.left}, ${margin.top})`)

		// Scales
		const xScale = d3
			.scaleLinear()
			.domain(d3.extent(noChange, (d) => d.age) as [number, number])
			.range([0, w])

		const allRisks = [
			...noChange.flatMap((d) => [d.risk, d.confidenceInterval[1]]),
			...(showImproved ? improved.flatMap((d) => [d.risk, d.confidenceInterval[1]]) : []),
		]
		const yScale = d3
			.scaleLinear()
			.domain([0, Math.max(...allRisks, 10) * 1.1])
			.range([h, 0])

		// Grid
		g.append('g')
			.attr('class', 'grid')
			.call(d3.axisLeft(yScale).ticks(5).tickSize(-w).tickFormat(() => ''))
			.call((g) => g.select('.domain').remove())
			.call((g) => g.selectAll('.tick line').attr('stroke', '#e2e8f0'))

		// Axes
		g.append('g')
			.attr('transform', `translate(0, ${h})`)
			.call(d3.axisBottom(xScale).ticks(6).tickFormat((d) => `${d}`))
			.call((g) => g.select('.domain').attr('stroke', '#cbd5e1'))
			.call((g) => g.selectAll('.tick text').attr('fill', '#64748b').attr('font-size', '11px'))

		g.append('g')
			.call(d3.axisLeft(yScale).ticks(5).tickFormat((d) => `${d}%`))
			.call((g) => g.select('.domain').attr('stroke', '#cbd5e1'))
			.call((g) => g.selectAll('.tick text').attr('fill', '#64748b').attr('font-size', '11px'))

		// Confidence band (no change)
		const areaNoChange = d3
			.area<{
				age: number
				risk: number
				confidenceInterval: [number, number]
			}>()
			.x((d) => xScale(d.age))
			.y0((d) => yScale(d.confidenceInterval[0]))
			.y1((d) => yScale(d.confidenceInterval[1]))
			.curve(d3.curveMonotoneX)

		g.append('path')
			.datum(noChange)
			.attr('d', areaNoChange)
			.attr('fill', CHART_COLORS.noChange)
			.attr('opacity', 0.08)

		// No-change line
		const line = d3
			.line<{age: number; risk: number}>()
			.x((d) => xScale(d.age))
			.y((d) => yScale(d.risk))
			.curve(d3.curveMonotoneX)

		const noChangePath = g
			.append('path')
			.datum(noChange)
			.attr('fill', 'none')
			.attr('stroke', CHART_COLORS.noChange)
			.attr('stroke-width', 2.5)
			.attr('d', line)

		const totalLength = noChangePath.node()?.getTotalLength() ?? 0
		noChangePath
			.attr('stroke-dasharray', `${totalLength} ${totalLength}`)
			.attr('stroke-dashoffset', totalLength)
			.transition()
			.duration(2000)
			.ease(d3.easeCubicOut)
			.attr('stroke-dashoffset', 0)

		// Improved line + band
		if (showImproved && improved.length) {
			const areaImproved = d3
				.area<{
					age: number
					risk: number
					confidenceInterval: [number, number]
				}>()
				.x((d) => xScale(d.age))
				.y0((d) => yScale(d.confidenceInterval[0]))
				.y1((d) => yScale(d.confidenceInterval[1]))
				.curve(d3.curveMonotoneX)

			g.append('path')
				.datum(improved)
				.attr('d', areaImproved)
				.attr('fill', CHART_COLORS.improved)
				.attr('opacity', 0.08)

			const improvedPath = g
				.append('path')
				.datum(improved)
				.attr('fill', 'none')
				.attr('stroke', CHART_COLORS.improved)
				.attr('stroke-width', 2.5)
				.attr('stroke-dasharray', '8 4')
				.attr('d', line)

			const improvedLength = improvedPath.node()?.getTotalLength() ?? 0
			improvedPath
				.attr('stroke-dasharray', `${improvedLength} ${improvedLength}`)
				.attr('stroke-dashoffset', improvedLength)
				.transition()
				.delay(500)
				.duration(2000)
				.ease(d3.easeCubicOut)
				.attr('stroke-dashoffset', 0)
				.on('end', function () {
					d3.select(this).attr('stroke-dasharray', '8 4')
				})
		}

		// Milestones
		const noChangeMilestones = milestones.filter((m) => m.scenario === 'noChange')
		g.selectAll('.milestone')
			.data(noChangeMilestones)
			.enter()
			.append('g')
			.attr('transform', (d) => {
				const point = noChange.find((p) => p.age === d.age)
				return `translate(${xScale(d.age)}, ${yScale(point?.risk ?? 0)})`
			})
			.each(function (d) {
				d3.select(this)
					.append('circle')
					.attr('r', 5)
					.attr('fill', CHART_COLORS.critical)
					.attr('stroke', '#f1f5f9')
					.attr('stroke-width', 2)

				d3.select(this)
					.append('text')
					.attr('y', -10)
					.attr('text-anchor', 'middle')
					.attr('fill', '#d97706')
					.attr('font-size', '10px')
					.attr('font-weight', 'bold')
					.text(d.condition)
			})

		// Axis labels
		g.append('text')
			.attr('x', w / 2)
			.attr('y', h + 35)
			.attr('text-anchor', 'middle')
			.attr('fill', '#475569')
			.attr('font-size', '11px')
			.text('Tuổi')

		g.append('text')
			.attr('transform', 'rotate(-90)')
			.attr('y', -40)
			.attr('x', -h / 2)
			.attr('text-anchor', 'middle')
			.attr('fill', '#475569')
			.attr('font-size', '11px')
			.text('Rủi ro (%)')
	}, [noChange, improved, milestones, width, height, showImproved])

	return <svg ref={svgRef} width={width} height={height} className='w-full' />
}
