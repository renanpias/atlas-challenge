import type { Ref } from 'vue'

const PAGE_SIZE = 24

export function useInfiniteScroll<T>(source: Ref<T[]>) {
  const page = ref(1)

  const visible = computed(() => source.value.slice(0, page.value * PAGE_SIZE))
  const hasMore = computed(() => visible.value.length < source.value.length)
  const total = computed(() => source.value.length)

  function loadMore() {
    if (hasMore.value) {
      page.value += 1
    }
  }

  function reset() {
    page.value = 1
  }

  watch(
    () => source.value.length,
    (length, previousLength) => {
      if (length !== previousLength) {
        reset()
      }
    },
  )

  return { visible, hasMore, total, loadMore, reset, pageSize: PAGE_SIZE }
}
