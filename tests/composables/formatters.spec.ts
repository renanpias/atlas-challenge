import { formatPrice, formatRating } from '../../composables/useProfessionals'

describe('formatPrice', () => {
  it('formata valores em reais sem casas decimais', () => {
    expect(formatPrice(120)).toMatch(/R\$\s?120/)
    expect(formatPrice(1500)).toMatch(/R\$\s?1\.500|R\$\s?1500/)
  })
})

describe('formatRating', () => {
  it('formata a avaliação com uma casa decimal', () => {
    expect(formatRating(4.8)).toBe('4.8')
    expect(formatRating(5)).toBe('5.0')
  })
})
