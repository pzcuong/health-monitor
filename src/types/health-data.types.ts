export interface DemographicsData {
	age: number
	sex: 'male' | 'female'
	height: number // cm
	weight: number // kg
	waist: number // cm
}

export interface VitalsData {
	systolicBP: number
	diastolicBP: number
	restingHR: number
}

export interface LabsData {
	totalCholesterol: number
	ldl: number
	hdl: number
	glucose: number
	hba1c: number
	triglycerides: number
}

export interface LifestyleData {
	smokingStatus: 'never' | 'former' | 'current'
	packYears: number
	alcoholFrequency: 'never' | 'occasional' | 'regular' | 'heavy'
	exerciseFrequency: 'none' | '1-2' | '3-4' | '5+'
	exerciseType: string[]
	sleepHours: number
	stressLevel: 1 | 2 | 3 | 4 | 5
	sedentaryHours: number // hours/day sitting
}

export interface FamilyHistoryData {
	prematureCVD: boolean
	affectedRelatives: number
	ageOfDiagnosis?: number
}

export interface DietData {
	saltIntake: 'low' | 'moderate' | 'high'
	fruitVegServings: number
	processedFoodFrequency: 'rare' | 'occasional' | 'frequent' | 'daily'
	sugarBeverageFrequency: 'never' | 'occasional' | 'frequent' | 'daily'
}

export interface FullHealthData {
	demographics: DemographicsData
	vitals: VitalsData
	labs: LabsData
	lifestyle: LifestyleData
	familyHistory: FamilyHistoryData
	diet: DietData
}

export type HealthDataField = keyof FullHealthData
