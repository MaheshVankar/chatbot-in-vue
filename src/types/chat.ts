export type BaseMessage = {
  id: string
  role: 'user' | 'assistant'
}

export type TextMessage = BaseMessage & {
  type: 'text'
  payload: {
    text: string
  }
}

export type RewardMessage = BaseMessage & {
  type: 'reward'
  payload: {
    title: string
    points: number
    imageUrl: string
  }
}

export type ChatMessage = TextMessage | RewardMessage
