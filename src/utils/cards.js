const STAGGER_MS = 90

export const cardNumber = (index) => String(index + 1).padStart(2, '0')

export const staggerDelay = (index) => index * STAGGER_MS

export const twoColumnStaggerDelay = (index) => (index % 2) * STAGGER_MS
