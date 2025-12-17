<script setup lang="ts">
import type { TextMessage } from '@/types/chat'

defineProps<{
  message: TextMessage
}>()
</script>

<template>
  <div class="d-flex mb-2">
    <div class="alert alert-secondary rounded-pill px-3 py-2">
      {{ message.payload.text }}
    </div>
  </div>
</template>
