import { ref } from 'vue'

const toastMessage = ref<string | null>(null)
let toastTimer: number | undefined

export function useClipboard() {
  async function copyText(text: string, label = 'Trecho copiado para a área de transferência'): Promise<boolean> {
    const cleanText = text.trimEnd()
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(cleanText)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = cleanText
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.focus()
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      showToast(label)
      return true
    } catch {
      showToast('Não foi possível copiar automaticamente')
      return false
    }
  }

  function showToast(message: string) {
    toastMessage.value = message
    if (toastTimer) {
      window.clearTimeout(toastTimer)
    }
    toastTimer = window.setTimeout(() => {
      toastMessage.value = null
    }, 2400)
  }

  return {
    toastMessage,
    copyText,
    showToast
  }
}
