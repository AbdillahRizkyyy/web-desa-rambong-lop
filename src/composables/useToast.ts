import { ref } from 'vue'

const isVisible = ref(false)
const message = ref('')
const type = ref<'success' | 'error'>('success')
let timeout: ReturnType<typeof setTimeout>

export const useToast = () => {
  const showToast = (msg: string, toastType: 'success' | 'error' = 'success') => {
    message.value = msg
    type.value = toastType
    isVisible.value = true
    
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => {
      isVisible.value = false
    }, 3000)
  }

  return { showToast, isVisible, message, type }
}
