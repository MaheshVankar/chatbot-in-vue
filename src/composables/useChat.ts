import { ref } from 'vue'
import type { ChatMessage } from '@/types/chat'
import birthdayImage from '../assets/birthday.jpg'

export function useChat() {
  const messages = ref<ChatMessage[]>([])
  const isLoading = ref(false)
  const hasSentTextResponse = ref(false)
  const STORAGE_KEY = 'chat-history'



function loadInitialMessages() {
  isLoading.value = true

  setTimeout(() => {
    const stored = localStorage.getItem(STORAGE_KEY)

    if (stored) {
      const parsed = JSON.parse(stored)

      messages.value = parsed.messages
      hasSentTextResponse.value = parsed.hasSentTextResponse
    } else {
      // Mocked initial conversation
      messages.value = [
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          type: 'text',
          payload: {
            text: 'Welcome! Hello Again AI Assistant.'
          }
        }
      ]
      hasSentTextResponse.value = false
    }

    isLoading.value = false
  }, 500)
}


function sendUserMessage(text: string) {
  messages.value.push({
    id: crypto.randomUUID(),
    role: 'user',
    type: 'text',
    payload: { text }
  })

  saveHistory()
  simulateAssistantReply()
}



function simulateAssistantReply() {
  isLoading.value = true

  setTimeout(() => {
    if (!hasSentTextResponse.value) {
      messages.value.push({
        id: crypto.randomUUID(),
        role: 'assistant',
        type: 'text',
        payload: {
          text: 'Here is the reward you asked for.'
        }
      })

      hasSentTextResponse.value = true
      saveHistory()
      isLoading.value = false
      return
    }

    messages.value.push({
      id: crypto.randomUUID(),
      role: 'assistant',
      type: 'reward',
      payload: {
        title: 'Birthday Special',
        points: 500,
        imageUrl: birthdayImage
      }
    })

    saveHistory()
    isLoading.value = false
  }, 700)
}


function saveHistory() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      messages: messages.value,
      hasSentTextResponse: hasSentTextResponse.value
    })
  )
}
function clearHistory() {
  localStorage.removeItem(STORAGE_KEY)
  messages.value = []
  hasSentTextResponse.value = false
}







  return {
    messages,
    isLoading,
    loadInitialMessages,
    sendUserMessage,
    clearHistory
  }
}
