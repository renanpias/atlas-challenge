export interface Professional {
  id: string
  name: string
  profession: string
  description: string
  price: number
  rating: number
  reviewCount: number
  distanceKm: number
  city: string
  neighborhood: string
  photoUrl: string
  gallery: string[]
  services: string[]
  available: boolean
}

export type SortOption = 'rating' | 'price-asc' | 'price-desc' | 'distance' | 'name'

export interface ProfessionalFilters {
  minPrice: number
  maxPrice: number
  minRating: number
  neighborhood: string
  availableOnly: boolean
}

export const DEFAULT_FILTERS: ProfessionalFilters = {
  minPrice: 0,
  maxPrice: 500,
  minRating: 0,
  neighborhood: '',
  availableOnly: false,
}

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'rating', label: 'Melhor avaliação' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'distance', label: 'Mais próximo' },
  { value: 'name', label: 'Nome (A–Z)' },
]
