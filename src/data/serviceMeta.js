const IMAGES = {
  haircut:
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1200&auto=format&fit=crop',
  beard:
    'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1200&auto=format&fit=crop',
  facial:
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop',
  kids: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1200&auto=format&fit=crop',
  styling:
    'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop',
  studio:
    'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop',
}

const DESCRIPTIONS = {
  haircut:
    'A precision cut tailored to your face shape, finished with a clean outline and a sharp mirror check.',
  beard:
    'Sculpting, lining and finishing for a beard that looks deliberate — not accidental.',
  facial:
    'A restorative facial ritual that cleanses, refreshes and leaves your skin looking its best.',
  kids: 'A patient, gentle cut for younger gentlemen — sharp results without the fuss.',
  styling:
    'A polished styling session with professional product finishing, ready for any occasion.',
  studio:
    'A signature grooming ritual, performed at your doorstep by a verified barber.',
}

function categoryFor(name = '') {
  const normalized = name.toLowerCase()

  if (normalized.includes('kid') || normalized.includes('child')) return 'kids'
  if (normalized.includes('facial') || normalized.includes('clean') || normalized.includes('skin')) {
    return 'facial'
  }
  if (normalized.includes('beard') || normalized.includes('shave')) return 'beard'
  if (normalized.includes('styl') || normalized.includes('wash')) return 'styling'
  if (normalized.includes('cut') || normalized.includes('hair')) return 'haircut'

  return 'studio'
}

export function serviceImage(service = {}) {
  if (service.imageUrl) return service.imageUrl
  return IMAGES[categoryFor(service.name)]
}

export function serviceDescription(service = {}) {
  if (service.description) return service.description
  return DESCRIPTIONS[categoryFor(service.name)]
}
