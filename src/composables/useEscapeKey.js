import { onUnmounted, toValue, watch } from 'vue'

/**
 * Écoute la touche `Escape` sur `document` uniquement lorsque `isActive` est vrai
 * (et non suspendu par `options.isSuspended`, utile pour les modales imbriquées).
 *
 * @param {import('vue').MaybeRefOrGetter<boolean>} isActive
 * @param {(event: KeyboardEvent) => void} handler
 * @param {{ isSuspended?: import('vue').MaybeRefOrGetter<boolean> }} [options]
 */
export function useEscapeKey(isActive, handler, options = {}) {
  const { isSuspended } = options

  const onKeydown = (e) => {
    if (e.key !== 'Escape') return
    if (!toValue(isActive) || toValue(isSuspended)) return
    handler(e)
  }

  const attach = () => {
    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', onKeydown)
    }
  }

  const detach = () => {
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', onKeydown)
    }
  }

  watch(
    () => Boolean(toValue(isActive)),
    (active) => {
      if (active) attach()
      else detach()
    },
    { immediate: true }
  )

  onUnmounted(detach)
}
