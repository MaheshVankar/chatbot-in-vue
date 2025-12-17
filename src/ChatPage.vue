<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount  } from 'vue'
import { useChat } from './composables/useChat'
import ChatWindow from './components/ChatWindow.vue'


const { messages, isLoading, sendUserMessage, loadInitialMessages, clearHistory } = useChat()
const input = ref('')

onMounted(loadInitialMessages)

function submit() {
  if (!input.value.trim()) return
  sendUserMessage(input.value)
  input.value = ''
}
function handleKeydown(event: KeyboardEvent) {
  if (event.ctrlKey && event.key === '5') {
    event.preventDefault()
    clearHistory()
    location.reload()
  }
}

onMounted(() => {
  loadInitialMessages()
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

</script>

<template>
  <ChatWindow :messages="messages" />

 <div v-if="isLoading" class="loading">
  Assistant is responding...
</div>

<input style="position: fixed;
    bottom: 1px;
    width: 330px;
    height: 50px;"
  v-model="input"
  :disabled="isLoading"
  @keydown.enter="submit"
  placeholder="Type a message..."
/>

</template>
<style scoped>
/* .input-container {
    position: fixed;
    bottom: 0px;
    width: 100%;
    display: flex;
    justify-content: left;
    background: #ffffff;
    height: 50px;
}    */
</style>
