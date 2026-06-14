import { nextTick } from 'vue'
import { SEARCH_DEBOUNCE_MS } from '../../composables/useDebounce'
import { useProfessionals } from '../../composables/useProfessionals'
import { DEFAULT_FILTERS, type Professional } from '../../types/professional'
import { withSetup } from '../helpers/withSetup'

jest.mock('~/data/professionals.json', () => require('../fixtures/professionals').mockProfessionals)

describe('useProfessionals', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('retorna profissional por id', () => {
    const { result, scope } = withSetup(() => useProfessionals())

    expect(result.getById('prof-0001')?.name).toBe('Ana Silva')
    expect(result.getById('invalid')).toBeUndefined()
    scope.stop()
  })

  it('filtra por busca com debounce', async () => {
    const { result, scope } = withSetup(() => useProfessionals())

    result.query.value = 'designer'
    await nextTick()
    jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS)

    expect(result.filtered.value).toHaveLength(2)
    expect(
      result.filtered.value.every((p: Professional) =>
        p.profession.toLowerCase().includes('designer'),
      ),
    ).toBe(true)
    scope.stop()
  })

  it('filtra por bairro', () => {
    const { result, scope } = withSetup(() => useProfessionals())

    result.filters.neighborhood = 'Centro'

    expect(result.filtered.value).toHaveLength(2)
    expect(result.filtered.value.every((p: Professional) => p.neighborhood === 'Centro')).toBe(true)
    scope.stop()
  })

  it('filtra apenas disponíveis', () => {
    const { result, scope } = withSetup(() => useProfessionals())

    result.filters.availableOnly = true

    expect(result.filtered.value.every((p: Professional) => p.available)).toBe(true)
    expect(result.filtered.value).toHaveLength(3)
    scope.stop()
  })

  it('ordena por menor preço', () => {
    const { result, scope } = withSetup(() => useProfessionals())

    result.sortBy.value = 'price-asc'

    const prices = result.filtered.value.map((p: Professional) => p.price)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
    scope.stop()
  })

  it('conta filtros ativos corretamente', () => {
    const { result, scope } = withSetup(() => useProfessionals())

    expect(result.activeFilterCount.value).toBe(0)

    result.filters.neighborhood = 'Centro'
    result.filters.availableOnly = true

    expect(result.activeFilterCount.value).toBe(2)
    scope.stop()
  })

  it('reseta filtros e busca', () => {
    const { result, scope } = withSetup(() => useProfessionals())

    result.query.value = 'ana'
    result.sortBy.value = 'price-asc'
    result.filters.neighborhood = 'Centro'
    result.filters.availableOnly = true

    result.resetFilters()

    expect(result.query.value).toBe('')
    expect(result.sortBy.value).toBe('rating')
    expect(result.filters).toEqual({ ...DEFAULT_FILTERS })
    scope.stop()
  })

  it('reinicia paginação ao limpar a busca e permite carregar mais', async () => {
    const { result, scope } = withSetup(() => useProfessionals())

    result.query.value = 'designer'
    await nextTick()
    jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS)

    result.loadMore()
    expect(result.visible.value.length).toBeLessThanOrEqual(result.total.value)

    result.query.value = ''
    await nextTick()
    jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS)

    expect(result.visible.value).toHaveLength(Math.min(24, result.total.value))

    if (result.total.value > 24) {
      expect(result.hasMore.value).toBe(true)
      result.loadMore()
      expect(result.visible.value.length).toBeGreaterThan(24)
    }

    scope.stop()
  })

  it('exibe todos os resultados quando há menos de PAGE_SIZE itens', () => {
    const { result, scope } = withSetup(() => useProfessionals())

    expect(result.visible.value).toHaveLength(4)
    expect(result.total.value).toBe(4)
    expect(result.hasMore.value).toBe(false)
    scope.stop()
  })

  it('calcula faixa de preço do dataset', () => {
    const { result, scope } = withSetup(() => useProfessionals())

    expect(result.priceRange.value.min).toBe(80)
    expect(result.priceRange.value.max).toBe(200)
    scope.stop()
  })

  it('lista bairros únicos ordenados', () => {
    const { result, scope } = withSetup(() => useProfessionals())

    expect(result.neighborhoods.value).toEqual(['Campeche', 'Centro', 'Trindade'])
    scope.stop()
  })
})
