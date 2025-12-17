<script setup lang="ts">
import type { RewardMessage } from '@/types/chat'

defineProps<{
  message: RewardMessage
}>()
</script>

<template>
  <div class="card mb-3" style="max-width: 300px;">
    <img
      :src="message.payload.imageUrl"
      class="card-img-top"
      alt="Reward image"
    />

    <div class="card-body text-center">
      <h5 class="card-title">
        {{ message.payload.title }}
      </h5>

      <p class="card-text fw-bold">
        {{ message.payload.points }} Points
      </p>

      <button class="btn btn-primary btn-sm">
        Redeem
      </button>
    </div>
  </div>
</template>
