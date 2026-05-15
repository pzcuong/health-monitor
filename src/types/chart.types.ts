export interface GaugeChartProps {
	value: number
	max?: number
	size?: number
	strokeWidth?: number
	label?: string
	unit?: string
}

export interface LineChartProps {
	data: {
		noChange: Array<{age: number; risk: number}>
		improved: Array<{age: number; risk: number}>
		confidenceInterval?: Array<{age: number; upper: number; lower: number}>
	}
	width?: number
	height?: number
}

export interface ComparisonChartProps {
	data: {
		chronological: number
		heart: number
		vessel: number
		metabolic: number
	}
	width?: number
	height?: number
}

export interface StackedBarChartProps {
	data: Array<{
		factor: string
		impact: number
		color: string
	}>
	width?: number
	height?: number
}

export interface PieChartProps {
	data: Array<{
		label: string
		value: number
		color: string
	}>
	size?: number
	innerRadius?: number
}
