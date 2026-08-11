import { onMounted, onBeforeUnmount, type Ref } from 'vue'

/**
 * useScrollReveal — attaches an IntersectionObserver to any DOM element(s).
 * When the element enters the viewport, the 'revealed' class is added.
 * 
 * Signature:
 *   useScrollReveal(ref, { threshold, rootMargin })
 *
 * Usage in a component:
 *   const sectionRef = ref<HTMLElement | null>(null)
 *   useScrollReveal(sectionRef)
 */
export function useScrollReveal(
  target: Ref<HTMLElement | null | undefined>,
  options: IntersectionObserverInit = {}
) {
  let observer: IntersectionObserver | null = null
  let mutationObserver: MutationObserver | null = null
  const observedElements = new Set<Element>()

  onMounted(() => {
    const el = target.value
    if (!el) return

    const opts: IntersectionObserverInit = {
      threshold: options.threshold ?? 0.08,
      rootMargin: options.rootMargin ?? '0px 0px -40px 0px',
    }

    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
        } else {
          entry.target.classList.remove('revealed')
        }
      })
    }, opts)

    const REVEAL_SELECTOR = '.reveal, .reveal-left, .reveal-right, .reveal-zoom, .reveal-fade'
    
    const observeTargets = () => {
      const targets = el.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
      if (targets.length > 0) {
        targets.forEach(t => {
          if (!observedElements.has(t)) {
            observer!.observe(t)
            observedElements.add(t)
          }
        })
      } else {
        if (!observedElements.has(el)) {
          observer!.observe(el)
          observedElements.add(el)
        }
      }
    }

    observeTargets()

    mutationObserver = new MutationObserver(() => {
      observeTargets()
    })

    mutationObserver.observe(el, { childList: true, subtree: true })
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    mutationObserver?.disconnect()
  })
}
