import { ref, computed, watch, reactive, effectScope, nextTick } from 'vue'
import { useDebounce } from '../composables/useDebounce'
import { useInfiniteScroll } from '../composables/useInfiniteScroll'

const stateStore = new Map<string, ReturnType<typeof ref>>()

const mockRoute = {
  path: '/',
  query: {} as Record<string, string | string[] | undefined>,
}

const mockRouter = {
  replace: jest.fn(),
}

function useState<T>(key: string, init: () => T) {
  if (!stateStore.has(key)) {
    stateStore.set(key, ref(init()))
  }

  return stateStore.get(key)! as ReturnType<typeof ref<T>>
}

function resetStateStore() {
  stateStore.clear()
}

Object.assign(globalThis, {
  ref,
  computed,
  watch,
  reactive,
  effectScope,
  nextTick,
  useState,
  useDebounce,
  useInfiniteScroll,
  useRoute: () => mockRoute,
  useRouter: () => mockRouter,
})

beforeEach(() => {
  resetStateStore()
  mockRoute.path = '/'
  mockRoute.query = {}
  mockRouter.replace.mockClear()
})
