import type { ProfessionalFilters, SortOption } from '~/types/professional'
import { DEFAULT_FILTERS, SORT_OPTIONS } from '~/types/professional'

export interface ProfessionalQueryState {
  query: string
  sortBy: SortOption
  filters: ProfessionalFilters
}

const VALID_SORT_OPTIONS = new Set<SortOption>(SORT_OPTIONS.map((option) => option.value))

type RouteQuery = Record<string, string | string[] | undefined>

function readQueryParam(query: RouteQuery, key: string): string {
  const value = query[key]
  if (Array.isArray(value)) return value[0] ?? ''
  return value ?? ''
}

function parseNumber(value: string, fallback: number, min: number, max?: number): number {
  if (!value.trim()) return fallback

  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return fallback

  let result = Math.max(min, parsed)
  if (max !== undefined) result = Math.min(max, result)
  return result
}

export function parseProfessionalQuery(query: RouteQuery): ProfessionalQueryState {
  const sortRaw = readQueryParam(query, 'sort')
  const sortBy = VALID_SORT_OPTIONS.has(sortRaw as SortOption) ? (sortRaw as SortOption) : 'rating'

  const minPrice = parseNumber(
    readQueryParam(query, 'minPrice'),
    DEFAULT_FILTERS.minPrice,
    DEFAULT_FILTERS.minPrice,
  )
  const maxPrice = parseNumber(
    readQueryParam(query, 'maxPrice'),
    DEFAULT_FILTERS.maxPrice,
    minPrice,
    DEFAULT_FILTERS.maxPrice,
  )

  return {
    query: readQueryParam(query, 'q'),
    sortBy,
    filters: {
      minPrice,
      maxPrice,
      minRating: parseNumber(
        readQueryParam(query, 'minRating'),
        DEFAULT_FILTERS.minRating,
        DEFAULT_FILTERS.minRating,
        5,
      ),
      neighborhood: readQueryParam(query, 'neighborhood'),
      availableOnly: readQueryParam(query, 'available') === '1',
    },
  }
}

export function serializeProfessionalQuery(state: ProfessionalQueryState): Record<string, string> {
  const result: Record<string, string> = {}

  const trimmedQuery = state.query.trim()
  if (trimmedQuery) result.q = trimmedQuery
  if (state.sortBy !== 'rating') result.sort = state.sortBy
  if (state.filters.neighborhood) result.neighborhood = state.filters.neighborhood
  if (state.filters.minPrice > DEFAULT_FILTERS.minPrice) {
    result.minPrice = String(state.filters.minPrice)
  }
  if (state.filters.maxPrice < DEFAULT_FILTERS.maxPrice) {
    result.maxPrice = String(state.filters.maxPrice)
  }
  if (state.filters.minRating > DEFAULT_FILTERS.minRating) {
    result.minRating = String(state.filters.minRating)
  }
  if (state.filters.availableOnly) result.available = '1'

  return result
}

export function buildRouteQueryFromState(
  state: ProfessionalQueryState,
): Record<string, string | undefined> {
  const serialized = serializeProfessionalQuery(state)

  return {
    q: serialized.q,
    sort: serialized.sort,
    neighborhood: serialized.neighborhood,
    minPrice: serialized.minPrice,
    maxPrice: serialized.maxPrice,
    minRating: serialized.minRating,
    available: serialized.available,
  }
}

export function areProfessionalQueriesEqual(
  current: RouteQuery,
  next: Record<string, string>,
): boolean {
  const normalizedCurrent = serializeProfessionalQuery(parseProfessionalQuery(current))
  const keys = new Set([...Object.keys(normalizedCurrent), ...Object.keys(next)])

  for (const key of keys) {
    if ((normalizedCurrent[key] ?? '') !== (next[key] ?? '')) return false
  }

  return true
}
