import professionalsData from '~/data/professionals.json'
import type { Professional, ProfessionalFilters, SortOption } from '~/types/professional'
import { DEFAULT_FILTERS } from '~/types/professional'
import {
  areProfessionalQueriesEqual,
  parseProfessionalQuery,
  serializeProfessionalQuery,
} from '~/composables/useProfessionalQuery'

function sortProfessionals(list: Professional[], sortBy: SortOption): Professional[] {
  const sorted = [...list]

  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'distance':
      return sorted.sort((a, b) => a.distanceKm - b.distanceKm)
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
    case 'rating':
    default:
      return sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
  }
}

export function useProfessionals() {
  const route = useRoute()
  const router = useRouter()

  const professionals = useState<Professional[]>(
    'professionals',
    () => professionalsData as Professional[],
  )

  const initialState = parseProfessionalQuery(route.query)
  const query = ref(initialState.query)
  const debouncedQuery = useDebounce(query, 300)
  const sortBy = ref<SortOption>(initialState.sortBy)
  const filters = reactive<ProfessionalFilters>({ ...initialState.filters })

  let isUpdatingFromRoute = false

  const isListPage = computed(() => route.path === '/')

  function applyQueryState(state: ReturnType<typeof parseProfessionalQuery>) {
    query.value = state.query
    sortBy.value = state.sortBy
    Object.assign(filters, state.filters)
  }

  function syncToRoute() {
    if (!isListPage.value || isUpdatingFromRoute) return

    const nextQuery = serializeProfessionalQuery({
      query: debouncedQuery.value,
      sortBy: sortBy.value,
      filters: { ...filters },
    })

    if (areProfessionalQueriesEqual(route.query, nextQuery)) return

    router.replace({ query: nextQuery })
  }

  watch(
    () => route.query,
    (newQuery) => {
      const parsed = parseProfessionalQuery(newQuery)

      if (
        parsed.query === debouncedQuery.value &&
        parsed.sortBy === sortBy.value &&
        parsed.filters.minPrice === filters.minPrice &&
        parsed.filters.maxPrice === filters.maxPrice &&
        parsed.filters.minRating === filters.minRating &&
        parsed.filters.neighborhood === filters.neighborhood &&
        parsed.filters.availableOnly === filters.availableOnly
      ) {
        return
      }

      isUpdatingFromRoute = true
      applyQueryState(parsed)
      nextTick(() => {
        isUpdatingFromRoute = false
      })
    },
  )

  watch([debouncedQuery, sortBy, filters], syncToRoute, { deep: true })

  const neighborhoods = computed(() => {
    const set = new Set(professionals.value.map((p) => p.neighborhood))
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'))
  })

  const priceRange = computed(() => {
    const prices = professionals.value.map((p) => p.price)
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    }
  })

  const filtered = computed(() => {
    const q = debouncedQuery.value.trim().toLowerCase()

    const list = professionals.value.filter((p) => {
      const matchesQuery =
        !q || p.name.toLowerCase().includes(q) || p.profession.toLowerCase().includes(q)

      const matchesPrice = p.price >= filters.minPrice && p.price <= filters.maxPrice
      const matchesRating = p.rating >= filters.minRating
      const matchesNeighborhood = !filters.neighborhood || p.neighborhood === filters.neighborhood
      const matchesAvailability = !filters.availableOnly || p.available

      return (
        matchesQuery && matchesPrice && matchesRating && matchesNeighborhood && matchesAvailability
      )
    })

    return sortProfessionals(list, sortBy.value)
  })

  const { visible, hasMore, total, loadMore } = useInfiniteScroll(filtered)

  function getById(id: string): Professional | undefined {
    return professionals.value.find((p) => p.id === id)
  }

  function resetFilters() {
    Object.assign(filters, DEFAULT_FILTERS)
    query.value = ''
    sortBy.value = 'rating'

    if (isListPage.value) {
      router.replace({ query: {} })
    }
  }

  const activeFilterCount = computed(() => {
    let count = 0
    if (filters.minPrice > DEFAULT_FILTERS.minPrice) count++
    if (filters.maxPrice < DEFAULT_FILTERS.maxPrice) count++
    if (filters.minRating > 0) count++
    if (filters.neighborhood) count++
    if (filters.availableOnly) count++
    return count
  })

  return {
    professionals,
    query,
    sortBy,
    filters,
    filtered,
    visible,
    hasMore,
    total,
    loadMore,
    getById,
    resetFilters,
    neighborhoods,
    priceRange,
    activeFilterCount,
  }
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatRating(value: number): string {
  return value.toFixed(1)
}
