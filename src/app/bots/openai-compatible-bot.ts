import { ChatError, ErrorCode } from '~utils/errors'
import { parseSSEResponse } from '~utils/sse'
import { AbstractBot, SendMessageParams } from './abstract-bot'

interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface ConversationContext {
  messages: ChatMessage[]
}

const CONTEXT_SIZE = 9

export class OpenAICompatibleBot extends AbstractBot {
  private conversationContext?: ConversationContext

  constructor(
    private apiHost: string,
    private apiKey: string,
    private modelId: string,
    private displayName: string,
  ) {
    super()
  }

  async doSendMessage(params: SendMessageParams) {
    if (!this.apiKey) {
      throw new ChatError(`API key not set for ${this.displayName}`, ErrorCode.API_KEY_NOT_SET)
    }

    if (!this.conversationContext) {
      this.conversationContext = { messages: [] }
    }

    const messages: ChatMessage[] = [
      { role: 'system', content: 'You are a helpful assistant.' },
      ...this.conversationContext.messages.slice(-(CONTEXT_SIZE + 1)),
      { role: 'user', content: params.prompt },
    ]

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.apiKey}`,
    }

    const resp = await fetch(`${this.apiHost}/v1/chat/completions`, {
      method: 'POST',
      signal: params.signal,
      headers,
      body: JSON.stringify({
        model: this.modelId,
        messages,
        stream: true,
      }),
    })

    if (!resp.ok) {
      const error = await resp.text()
      throw new ChatError(`${this.displayName} API error: ${error}`, ErrorCode.UNKOWN_ERROR)
    }

    this.conversationContext.messages.push({ role: 'user', content: params.rawUserInput || params.prompt })

    let done = false
    const result: ChatMessage = { role: 'assistant', content: '' }

    const finish = () => {
      done = true
      params.onEvent({ type: 'DONE' })
      this.conversationContext!.messages.push(result)
    }

    await parseSSEResponse(resp, (message) => {
      if (message === '[DONE]') {
        finish()
        return
      }
      let data
      try {
        data = JSON.parse(message)
      } catch {
        return
      }
      if (data?.choices?.length) {
        const delta = data.choices[0].delta
        if (delta?.content) {
          result.content += delta.content
          params.onEvent({
            type: 'UPDATE_ANSWER',
            data: { text: result.content },
          })
        }
      }
    })

    if (!done) {
      finish()
    }
  }

  resetConversation() {
    this.conversationContext = undefined
  }

  get name() {
    return this.displayName
  }
}
