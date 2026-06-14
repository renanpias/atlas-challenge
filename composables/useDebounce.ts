export const SEARCH_DEBOUNCE_MS = 1200

export function useDebounce<T>(value: Ref<T>, delay = SEARCH_DEBOUNCE_MS) {
  const debounced = ref(value.value) as Ref<T>

  let timeout: ReturnType<typeof setTimeout> | null = null

  watch(value, (newValue) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => {
      debounced.value = newValue
    }, delay)
  })

  return debounced
}
