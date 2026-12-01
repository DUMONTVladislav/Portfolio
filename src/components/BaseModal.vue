<script setup>
/**
 * Modale accessible réutilisable téléportée dans `<body>`.
 * Gère le piège à focus, la restauration du focus, le verrouillage du scroll et la touche `Échap`.
 * Variantes : `default` (slots `header`, défaut, `footer`) et `lightbox` (aperçu image plein écran).
 */
import { ref } from 'vue'
import { useFocusTrap } from '@/composables/useFocusTrap.js'

const props = defineProps({
  open: {
    type: Boolean,
    required: true
  },
  labelledBy: {
    type: String,
    required: true
  },
  closeAriaLabel: {
    type: String,
    default: 'Close'
  },
  maxWidth: {
    type: String,
    default: '800px'
  },
  suspended: {
    type: Boolean,
    default: false
  },
  variant: {
    type: String,
    default: 'default',
    validator: (val) => ['default', 'lightbox'].includes(val)
  }
})

const emit = defineEmits(['close'])

const modalRef = ref(null)

const close = () => {
  emit('close')
}

useFocusTrap(modalRef, () => props.open, {
  isSuspended: () => props.suspended,
  onEscape: close
})
</script>

<template>
  <Teleport to="body">
    <Transition :name="variant === 'lightbox' ? 'zoom-modal' : 'modal'">
      <div
        v-if="open"
        :class="variant === 'lightbox' ? 'zoom-lightbox-backdrop' : 'modal-backdrop'"
        @click="close"
      >
        <div
          ref="modalRef"
          :class="variant === 'lightbox' ? 'zoom-lightbox-content' : 'modal-content'"
          :style="variant === 'default' ? { maxWidth } : undefined"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="labelledBy"
          tabindex="-1"
          @click.stop
        >
          <button
            type="button"
            class="modal-close-btn"
            @click="close"
            :aria-label="closeAriaLabel"
          >
            ✕
          </button>

          <template v-if="variant === 'default'">
            <div v-if="$slots.header" class="modal-header">
              <slot name="header" />
            </div>

            <div class="modal-body">
              <slot />
            </div>

            <div v-if="$slots.footer" class="modal-footer">
              <slot name="footer" />
            </div>
          </template>

          <slot v-else />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(5px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  box-sizing: border-box;
}

.modal-content {
  background: var(--nav-bg);
  border: 2px solid var(--accent-color);
  border-radius: 14px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: 2.5rem;
  position: relative;
  box-shadow: 0 0 30px var(--accent-color);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  box-sizing: border-box;
}

.modal-header {
  padding-right: 3rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  text-align: left;
}

.modal-body {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  text-align: left;
}

.modal-footer {
  display: flex;
  gap: 1rem;
  justify-content: flex-start;
  margin-top: 0.5rem;
  flex-wrap: wrap;
}

.modal-close-btn {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: transparent;
  border: 1px solid var(--accent-color);
  color: var(--accent-text);
  width: 35px;
  height: 35px;
  border-radius: 50%;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10;
}

.modal-close-btn:hover {
  background: var(--accent-color);
  color: #ffffff;
  box-shadow: 0 0 10px var(--accent-color);
  transform: rotate(90deg) scale(1.1);
}

.modal-close-btn:active {
  transform: rotate(90deg) scale(0.95);
}

.zoom-lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(8px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  overscroll-behavior: contain;
  box-sizing: border-box;
}

.zoom-lightbox-content {
  position: relative;
  max-width: 95vw;
  max-height: 95vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  opacity: 0;
  transform: scale(0.92) translateY(20px);
}

.zoom-modal-enter-active,
.zoom-modal-leave-active {
  transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.zoom-modal-enter-from,
.zoom-modal-leave-to {
  opacity: 0;
}

.zoom-modal-enter-active .zoom-lightbox-content,
.zoom-modal-leave-active .zoom-lightbox-content {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
}

.zoom-modal-enter-from .zoom-lightbox-content,
.zoom-modal-leave-to .zoom-lightbox-content {
  opacity: 0;
  transform: scale(0.9);
}

@media (max-width: 868px) {
  .modal-backdrop {
    padding: 0.75rem;
  }

  .modal-content {
    padding: 1.75rem 1.25rem;
    max-height: 94vh;
    gap: 1rem;
  }
}

@media (max-width: 540px) {
  .modal-backdrop {
    padding: 0.35rem;
  }

  .modal-content {
    padding: 1.25rem 0.85rem;
  }

  .modal-close-btn {
    top: 0.75rem;
    right: 0.75rem;
    width: 30px;
    height: 30px;
    font-size: 0.85rem;
  }

  .modal-footer {
    flex-direction: column;
    width: 100%;
  }

  .modal-footer :deep(.btn-outline) {
    width: 100%;
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .modal-close-btn,
  .modal-enter-active,
  .modal-leave-active,
  .modal-enter-active .modal-content,
  .modal-leave-active .modal-content,
  .zoom-modal-enter-active,
  .zoom-modal-leave-active,
  .zoom-modal-enter-active .zoom-lightbox-content,
  .zoom-modal-leave-active .zoom-lightbox-content {
    transition: none !important;
  }

  .modal-close-btn:hover {
    transform: none !important;
  }
}
</style>
