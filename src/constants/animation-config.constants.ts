export const ANIMATION = {
	heartbeat: {
		duration: 0.8,
		scale: 1.15,
		ease: 'elastic.out(1, 0.3)',
		repeat: -1,
	},
	cardEntrance: {
		duration: 0.6,
		stagger: 0.1,
		y: 40,
		ease: 'power2.out',
	},
	gaugeFill: {
		duration: 1.5,
		ease: 'power2.out',
	},
	cascade: {
		nodeDuration: 0.4,
		delayBetween: 0.3,
		ease: 'back.out(1.7)',
	},
	artery: {
		bloodFlowSpeed: 2,
		plaqueTransition: 0.5,
	},
} as const
