<script setup lang="ts">
import TextMessage from './TextMessage.vue'
import RewardMessage from './RewardMessage.vue'
import type { ChatMessage } from '@/types/chat'

defineProps<{
  messages: ChatMessage[]
}>()
</script>

<template>
  <div class="chat-window">
    <div v-for="msg in messages" :key="msg.id">
      <TextMessage v-if="msg.type === 'text'" :message="msg" />
      <RewardMessage v-else-if="msg.type === 'reward'" :message="msg" />
    </div>
  </div>
</template>
<style scoped>
.chat-window {
    margin-bottom: 50px;
    width: 330px;
    background: #efefef;
    display: flex;
    flex-direction: column;
    padding-left: 10px;
    /* align-items: center; */
} 
</style>

