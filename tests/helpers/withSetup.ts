import { effectScope, type EffectScope } from 'vue'

export function withSetup<T>(composable: () => T): { result: T; scope: EffectScope } {
  let result!: T
  const scope = effectScope(true)

  scope.run(() => {
    result = composable()
  })

  return { result, scope }
}
