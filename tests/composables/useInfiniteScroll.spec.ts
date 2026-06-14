import { nextTick, ref } from 'vue'
import { useInfiniteScroll } from '../../composables/useInfiniteScroll'
import { withSetup } from '../helpers/withSetup'

describe('useInfiniteScroll', () => {
  it('exibe apenas PAGE_SIZE itens inicialmente', () => {
    const source = ref(Array.from({ length: 100 }, (_, i) => i))

    const { result, scope } = withSetup(() => useInfiniteScroll(source))

    expect(result.visible.value).toHaveLength(24)
    expect(result.total.value).toBe(100)
    expect(result.hasMore.value).toBe(true)
    scope.stop()
  })

  it('carrega mais itens com loadMore', () => {
    const source = ref(Array.from({ length: 100 }, (_, i) => i))

    const { result, scope } = withSetup(() => useInfiniteScroll(source))

    result.loadMore()
    expect(result.visible.value).toHaveLength(48)

    result.loadMore()
    expect(result.visible.value).toHaveLength(72)
    scope.stop()
  })

  it('não carrega além do total disponível', () => {
    const source = ref([1, 2, 3])

    const { result, scope } = withSetup(() => useInfiniteScroll(source))

    expect(result.hasMore.value).toBe(false)
    result.loadMore()
    expect(result.visible.value).toHaveLength(3)
    scope.stop()
  })

  it('reinicia a paginação quando a fonte muda', () => {
    const source = ref(Array.from({ length: 100 }, (_, i) => i))

    const { result, scope } = withSetup(() => useInfiniteScroll(source))

    result.loadMore()
    expect(result.visible.value).toHaveLength(48)

    source.value = Array.from({ length: 10 }, (_, i) => i)
    expect(result.visible.value).toHaveLength(10)
    expect(result.hasMore.value).toBe(false)
    scope.stop()
  })

  it('volta a paginar após a fonte crescer novamente', async () => {
    const source = ref(Array.from({ length: 100 }, (_, i) => i))

    const { result, scope } = withSetup(() => useInfiniteScroll(source))

    result.loadMore()
    expect(result.visible.value).toHaveLength(48)

    source.value = Array.from({ length: 10 }, (_, i) => i)
    await nextTick()

    source.value = Array.from({ length: 100 }, (_, i) => i)
    await nextTick()

    expect(result.visible.value).toHaveLength(24)
    expect(result.hasMore.value).toBe(true)

    result.loadMore()
    expect(result.visible.value).toHaveLength(48)
    scope.stop()
  })
})
