import { nextTick, ref } from 'vue'
import { useDebounce } from '../../composables/useDebounce'
import { withSetup } from '../helpers/withSetup'

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('retorna o valor inicial imediatamente', () => {
    const { result, scope } = withSetup(() => {
      const value = ref('initial')
      return useDebounce(value, 300)
    })

    expect(result.value).toBe('initial')
    scope.stop()
  })

  it('atualiza o valor somente após o delay', async () => {
    const { result, scope } = withSetup(() => {
      const value = ref('a')
      const debounced = useDebounce(value, 300)
      return { value, debounced }
    })

    result.value.value = 'b'
    await nextTick()

    expect(result.debounced.value).toBe('a')

    jest.advanceTimersByTime(299)
    expect(result.debounced.value).toBe('a')

    jest.advanceTimersByTime(1)
    expect(result.debounced.value).toBe('b')
    scope.stop()
  })

  it('cancela atualizações anteriores quando o valor muda rapidamente', async () => {
    const { result, scope } = withSetup(() => {
      const value = ref('a')
      const debounced = useDebounce(value, 300)
      return { value, debounced }
    })

    result.value.value = 'b'
    await nextTick()
    jest.advanceTimersByTime(100)
    result.value.value = 'c'
    await nextTick()
    jest.advanceTimersByTime(300)

    expect(result.debounced.value).toBe('c')
    scope.stop()
  })
})
