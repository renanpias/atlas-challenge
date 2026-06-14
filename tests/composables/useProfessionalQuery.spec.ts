import {
  areProfessionalQueriesEqual,
  parseProfessionalQuery,
  serializeProfessionalQuery,
} from '../../composables/useProfessionalQuery'
import { DEFAULT_FILTERS } from '../../types/professional'

describe('parseProfessionalQuery', () => {
  it('retorna defaults quando a query está vazia', () => {
    expect(parseProfessionalQuery({})).toEqual({
      query: '',
      sortBy: 'rating',
      filters: { ...DEFAULT_FILTERS },
    })
  })

  it('interpreta todos os parâmetros suportados', () => {
    expect(
      parseProfessionalQuery({
        q: 'designer',
        sort: 'price-asc',
        neighborhood: 'Centro',
        minPrice: '80',
        maxPrice: '200',
        minRating: '4',
        available: '1',
      }),
    ).toEqual({
      query: 'designer',
      sortBy: 'price-asc',
      filters: {
        minPrice: 80,
        maxPrice: 200,
        minRating: 4,
        neighborhood: 'Centro',
        availableOnly: true,
      },
    })
  })

  it('ignora sort inválido e faz clamp de números', () => {
    expect(parseProfessionalQuery({ sort: 'invalid', minRating: '99', minPrice: '-10' })).toEqual({
      query: '',
      sortBy: 'rating',
      filters: {
        ...DEFAULT_FILTERS,
        minPrice: 0,
        minRating: 5,
      },
    })
  })
})

describe('serializeProfessionalQuery', () => {
  it('omite valores iguais ao default', () => {
    expect(
      serializeProfessionalQuery({
        query: '',
        sortBy: 'rating',
        filters: { ...DEFAULT_FILTERS },
      }),
    ).toEqual({})
  })

  it('serializa apenas filtros ativos', () => {
    expect(
      serializeProfessionalQuery({
        query: 'designer',
        sortBy: 'price-asc',
        filters: {
          minPrice: 80,
          maxPrice: 200,
          minRating: 4,
          neighborhood: 'Centro',
          availableOnly: true,
        },
      }),
    ).toEqual({
      q: 'designer',
      sort: 'price-asc',
      neighborhood: 'Centro',
      minPrice: '80',
      maxPrice: '200',
      minRating: '4',
      available: '1',
    })
  })
})

describe('areProfessionalQueriesEqual', () => {
  it('considera queries equivalentes após normalização', () => {
    expect(
      areProfessionalQueriesEqual(
        { q: 'designer', sort: ['price-asc'] },
        { q: 'designer', sort: 'price-asc' },
      ),
    ).toBe(true)
  })

  it('detecta diferenças entre queries', () => {
    expect(areProfessionalQueriesEqual({ q: 'designer' }, { q: 'dev' })).toBe(false)
  })
})
