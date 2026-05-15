import {useRef, useEffect} from 'react'
import * as d3 from 'd3'

interface PieChartProps {
	data: Array<{
		label: string
		value: number
		color: string
	}>
	size?: number
	innerRadius?: number
}

export function PieChart({data, size = 200, innerRadius = 60}: PieChartProps) {
	const svgRef = useRef<SVGSVGElement>(null)

	useEffect(() => {
		if (!svgRef.current || !data.length) return

		const radius = size / 2
		const svg = d3.select(svgRef.current)
		svg.selectAll('*').remove()

		const g = svg.append('g').attr('transform', `translate(${radius}, ${radius})`)

		const pie = d3
			.pie<{label: string; value: number; color: string}>()
			.value((d) => d.value)
			.sort(null)
			.padAngle(0.02)

		const arc = d3
			.arc<d3.PieArcDatum<{label: string; value: number; color: string}>>()
			.innerRadius(innerRadius)
			.outerRadius(radius - 10)

		const arcs = g
			.selectAll('.arc')
			.data(pie(data))
			.enter()
			.append('g')
			.attr('class', 'arc')

		arcs
			.append('path')
			.attr('d', arc)
			.attr('fill', (d) => d.data.color)
			.attr('opacity', 0.85)
			.attr('stroke', '#ffffff')
			.attr('stroke-width', 2)
			.transition()
			.duration(1000)
			.attrTween('d', function (d) {
				const i = d3.interpolate({startAngle: 0, endAngle: 0}, d)
				return (t: number) => arc(i(t))!
			})

		// Labels
		const labelArc = d3
			.arc<d3.PieArcDatum<{label: string; value: number; color: string}>>()
			.innerRadius(radius * 0.55)
			.outerRadius(radius * 0.55)

		arcs.append('text')
			.attr('transform', (d) => `translate(${labelArc.centroid(d)})`)
			.attr('text-anchor', 'middle')
			.attr('fill', '#334155')
			.attr('font-size', '9px')
			.attr('font-weight', 'bold')
			.attr('opacity', 0)
			.text((d) => (d.data.value > 5 ? `${d.data.value}%` : ''))
			.transition()
			.delay(800)
			.duration(400)
			.attr('opacity', 1)
	}, [data, size, innerRadius])

	return <svg ref={svgRef} width={size} height={size} className='mx-auto' />
}
