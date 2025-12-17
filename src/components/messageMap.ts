import TextMessage from './TextMessage.vue'
import RewardMessage from './RewardMessage.vue'

export const messageComponentMap = {
  text: TextMessage,
  reward: RewardMessage
} as const
