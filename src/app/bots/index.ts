import { getUserConfig } from '~services/user-config'
import { BaichuanWebBot } from './baichuan'
import { BardBot } from './bard'
import { BingWebBot } from './bing'
import { ChatGPTBot } from './chatgpt'
import { ClaudeBot } from './claude'
import { GeminiBot } from './gemini-api'
import { GrokWebBot } from './grok'
import { LMSYSBot } from './lmsys'
import { OpenAICompatibleBot } from './openai-compatible-bot'
import { PerplexityBot } from './perplexity'
import { PiBot } from './pi'
import { QianwenWebBot } from './qianwen'
import { XunfeiBot } from './xunfei'

export type BotId =
  | 'chatgpt'
  | 'bing'
  | 'bard'
  | 'claude'
  | 'perplexity'
  | 'xunfei'
  | 'vicuna'
  | 'falcon'
  | 'mistral'
  | 'chatglm'
  | 'llama'
  | 'pi'
  | 'wizardlm'
  | 'qianwen'
  | 'baichuan'
  | 'yi'
  | 'grok'
  | 'gemini'
  // New models from app.chathub.gg
  | 'gpt5'
  | 'gpt5thinking'
  | 'gpt5mini'
  | 'claudesonnet'
  | 'claudesonnetthinking'
  | 'claudeopus'
  | 'claudehaiku'
  | 'gemini3pro'
  | 'gemini3flash'
  | 'gemini25pro'
  | 'gemini25flash'
  | 'grokfast'
  | 'kimi'
  | 'minimax'
  | 'deepseekv3'
  | 'deepseekr1'
  | 'llama4'
  | 'mistrallarge'
  | 'mistralmedium'
  | 'perplexitysonar'
  | 'doubao'
  | 'qwen3plus'
  | 'qwen3max'
  | 'qwen3vl'
  | 'glm47'
  | 'commanda'
  | 'amazonnova'

async function createOpenAICompatibleBot(
  configKey: string,
  apiHost: string,
  modelId: string,
  displayName: string,
): Promise<OpenAICompatibleBot> {
  const config = await getUserConfig()
  const apiKeyMap: Record<string, string> = {
    openai: config.openaiApiKey,
    anthropic: config.claudeApiKey,
    gemini: config.geminiApiKey,
    perplexity: config.perplexityApiKey,
  }
  const apiKey = apiKeyMap[configKey] || (config as Record<string, unknown>)[`${configKey}ApiKey`] as string || ''
  return new OpenAICompatibleBot(apiHost, apiKey, modelId, displayName)
}

export function createBotInstance(botId: BotId) {
  switch (botId) {
    // Legacy bots
    case 'chatgpt':
      return new ChatGPTBot()
    case 'bing':
      return new BingWebBot()
    case 'bard':
      return new BardBot()
    case 'claude':
      return new ClaudeBot()
    case 'xunfei':
      return new XunfeiBot()
    case 'vicuna':
      return new LMSYSBot('vicuna-33b')
    case 'chatglm':
      return new LMSYSBot('chatglm2-6b')
    case 'llama':
      return new LMSYSBot('llama-2-70b-chat')
    case 'wizardlm':
      return new LMSYSBot('wizardlm-13b')
    case 'falcon':
      return new LMSYSBot('falcon-180b-chat')
    case 'mistral':
      return new LMSYSBot('mixtral-8x7b-instruct-v0.1')
    case 'yi':
      return new LMSYSBot('yi-34b-chat')
    case 'pi':
      return new PiBot()
    case 'qianwen':
      return new QianwenWebBot()
    case 'baichuan':
      return new BaichuanWebBot()
    case 'perplexity':
      return new PerplexityBot()
    case 'grok':
      return new GrokWebBot()
    case 'gemini':
      return new GeminiBot()

    // New models — OpenAI
    case 'gpt5':
      return new OpenAICompatibleBot('https://api.openai.com', '', 'gpt-5.2', 'GPT-5.2')
    case 'gpt5thinking':
      return new OpenAICompatibleBot('https://api.openai.com', '', 'gpt-5.2-thinking', 'GPT-5.2 Thinking')
    case 'gpt5mini':
      return new OpenAICompatibleBot('https://api.openai.com', '', 'gpt-5-mini', 'GPT-5 mini')

    // New models — Claude
    case 'claudesonnet':
      return new OpenAICompatibleBot('https://api.anthropic.com', '', 'claude-sonnet-4-5-20250929', 'Claude Sonnet 4.5')
    case 'claudesonnetthinking':
      return new OpenAICompatibleBot('https://api.anthropic.com', '', 'claude-sonnet-4-5-20250929', 'Claude Sonnet 4.5 Thinking')
    case 'claudeopus':
      return new OpenAICompatibleBot('https://api.anthropic.com', '', 'claude-opus-4-6', 'Claude Opus 4.6')
    case 'claudehaiku':
      return new OpenAICompatibleBot('https://api.anthropic.com', '', 'claude-haiku-4-5-20251001', 'Claude Haiku 4.5')

    // New models — Gemini
    case 'gemini3pro':
      return new OpenAICompatibleBot('https://generativelanguage.googleapis.com', '', 'gemini-3-pro', 'Gemini 3 Pro')
    case 'gemini3flash':
      return new OpenAICompatibleBot('https://generativelanguage.googleapis.com', '', 'gemini-3-flash', 'Gemini 3 Flash')
    case 'gemini25pro':
      return new OpenAICompatibleBot('https://generativelanguage.googleapis.com', '', 'gemini-2.5-pro', 'Gemini 2.5 Pro')
    case 'gemini25flash':
      return new OpenAICompatibleBot('https://generativelanguage.googleapis.com', '', 'gemini-2.5-flash', 'Gemini 2.5 Flash')

    // New models — xAI
    case 'grokfast':
      return new OpenAICompatibleBot('https://api.x.ai', '', 'grok-4.1', 'Grok 4.1')

    // New models — Moonshot
    case 'kimi':
      return new OpenAICompatibleBot('https://api.moonshot.cn', '', 'kimi-k2.5', 'Kimi K2.5')

    // New models — MiniMax
    case 'minimax':
      return new OpenAICompatibleBot('https://api.minimax.chat', '', 'minimax-m2.1', 'MiniMax M2.1')

    // New models — DeepSeek
    case 'deepseekv3':
      return new OpenAICompatibleBot('https://api.deepseek.com', '', 'deepseek-chat', 'DeepSeek-V3.2')
    case 'deepseekr1':
      return new OpenAICompatibleBot('https://api.deepseek.com', '', 'deepseek-reasoner', 'DeepSeek-R1')

    // New models — Meta
    case 'llama4':
      return new OpenAICompatibleBot('https://api.together.xyz', '', 'meta-llama/Llama-4', 'Llama 4')

    // New models — Mistral
    case 'mistrallarge':
      return new OpenAICompatibleBot('https://api.mistral.ai', '', 'mistral-large-latest', 'Mistral Large 3')
    case 'mistralmedium':
      return new OpenAICompatibleBot('https://api.mistral.ai', '', 'mistral-medium-latest', 'Mistral Medium 3.1')

    // New models — Perplexity
    case 'perplexitysonar':
      return new OpenAICompatibleBot('https://api.perplexity.ai', '', 'sonar', 'Perplexity Sonar')

    // New models — ByteDance
    case 'doubao':
      return new OpenAICompatibleBot('https://ark.cn-beijing.volces.com/api/v3', '', 'doubao-seed-1.8', 'Doubao Seed 1.8')

    // New models — Alibaba
    case 'qwen3plus':
      return new OpenAICompatibleBot('https://dashscope.aliyuncs.com/compatible-mode', '', 'qwen3-plus', 'Qwen3 Plus')
    case 'qwen3max':
      return new OpenAICompatibleBot('https://dashscope.aliyuncs.com/compatible-mode', '', 'qwen3-max', 'Qwen3 Max')
    case 'qwen3vl':
      return new OpenAICompatibleBot('https://dashscope.aliyuncs.com/compatible-mode', '', 'qwen3-vl', 'Qwen3 VL')

    // New models — Zhipu
    case 'glm47':
      return new OpenAICompatibleBot('https://open.bigmodel.cn/api/paas', '', 'glm-4.7', 'GLM-4.7')

    // New models — Cohere
    case 'commanda':
      return new OpenAICompatibleBot('https://api.cohere.com/compatibility', '', 'command-a', 'Command A')

    // New models — Amazon
    case 'amazonnova':
      return new OpenAICompatibleBot('https://bedrock-runtime.us-east-1.amazonaws.com', '', 'amazon-nova', 'Amazon Nova')
  }
}

export type BotInstance = ReturnType<typeof createBotInstance>
