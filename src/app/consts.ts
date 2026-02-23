import claudeLogo from '~/assets/logos/anthropic.png'
import baichuanLogo from '~/assets/logos/baichuan.png'
import bardLogo from '~/assets/logos/bard.svg'
import bingLogo from '~/assets/logos/bing.svg'
import chatglmLogo from '~/assets/logos/chatglm.svg'
import chatgptLogo from '~/assets/logos/chatgpt.svg'
import falconLogo from '~/assets/logos/falcon.jpeg'
import geminiLogo from '~/assets/logos/gemini.png'
import grokLogo from '~/assets/logos/grok.png'
import llamaLogo from '~/assets/logos/llama.png'
import mistralLogo from '~/assets/logos/mistral.png'
import piLogo from '~/assets/logos/pi.png'
import pplxLogo from '~/assets/logos/pplx.jpg'
import qianwenLogo from '~/assets/logos/qianwen.png'
import vicunaLogo from '~/assets/logos/vicuna.jpg'
import wizardlmLogo from '~/assets/logos/wizardlm.png'
import xunfeiLogo from '~/assets/logos/xunfei.png'
import yiLogo from '~/assets/logos/yi.svg'
// New model logos
import gpt5Logo from '~/assets/logos/gpt5.svg'
import deepseekLogo from '~/assets/logos/deepseek.svg'
import kimiLogo from '~/assets/logos/kimi.svg'
import minimaxLogo from '~/assets/logos/minimax.svg'
import doubaoLogo from '~/assets/logos/doubao.svg'
import commandaLogo from '~/assets/logos/commanda.svg'
import amazonnovaLogo from '~/assets/logos/amazonnova.svg'
import { BotId } from './bots'

export interface BotGroup {
  name: string
  bots: BotId[]
}

// Company-grouped model list matching app.chathub.gg
export const BOT_GROUPS: BotGroup[] = [
  { name: 'OpenAI', bots: ['gpt5', 'gpt5thinking', 'gpt5mini'] },
  { name: 'Anthropic', bots: ['claudesonnet', 'claudesonnetthinking', 'claudeopus', 'claudehaiku'] },
  { name: 'Google', bots: ['gemini3pro', 'gemini3flash', 'gemini25pro', 'gemini25flash'] },
  { name: 'xAI', bots: ['grokfast'] },
  { name: 'Moonshot', bots: ['kimi'] },
  { name: 'MiniMax', bots: ['minimax'] },
  { name: 'DeepSeek', bots: ['deepseekv3', 'deepseekr1'] },
  { name: 'Meta', bots: ['llama4'] },
  { name: 'Mistral', bots: ['mistrallarge', 'mistralmedium'] },
  { name: 'Perplexity', bots: ['perplexitysonar'] },
  { name: 'ByteDance', bots: ['doubao'] },
  { name: 'Alibaba', bots: ['qwen3plus', 'qwen3max', 'qwen3vl'] },
  { name: 'Zhipu', bots: ['glm47'] },
  { name: 'Cohere', bots: ['commanda'] },
  { name: 'Amazon', bots: ['amazonnova'] },
]

export const CHATBOTS: Record<BotId, { name: string; avatar: string }> = {
  // === OpenAI ===
  gpt5: {
    name: 'GPT-5.2',
    avatar: gpt5Logo,
  },
  gpt5thinking: {
    name: 'GPT-5.2 Thinking',
    avatar: gpt5Logo,
  },
  gpt5mini: {
    name: 'GPT-5 mini',
    avatar: gpt5Logo,
  },
  chatgpt: {
    name: 'ChatGPT',
    avatar: chatgptLogo,
  },

  // === Anthropic ===
  claudesonnet: {
    name: 'Claude Sonnet 4.5',
    avatar: claudeLogo,
  },
  claudesonnetthinking: {
    name: 'Claude Sonnet 4.5 Thinking',
    avatar: claudeLogo,
  },
  claudeopus: {
    name: 'Claude Opus 4.6',
    avatar: claudeLogo,
  },
  claudehaiku: {
    name: 'Claude Haiku 4.5',
    avatar: claudeLogo,
  },
  claude: {
    name: 'Claude',
    avatar: claudeLogo,
  },

  // === Google ===
  gemini3pro: {
    name: 'Gemini 3 Pro',
    avatar: geminiLogo,
  },
  gemini3flash: {
    name: 'Gemini 3 Flash',
    avatar: geminiLogo,
  },
  gemini25pro: {
    name: 'Gemini 2.5 Pro',
    avatar: geminiLogo,
  },
  gemini25flash: {
    name: 'Gemini 2.5 Flash',
    avatar: geminiLogo,
  },
  gemini: {
    name: 'Gemini Pro',
    avatar: geminiLogo,
  },

  // === xAI ===
  grokfast: {
    name: 'Grok 4.1',
    avatar: grokLogo,
  },
  grok: {
    name: 'Grok',
    avatar: grokLogo,
  },

  // === Moonshot ===
  kimi: {
    name: 'Kimi K2.5',
    avatar: kimiLogo,
  },

  // === MiniMax ===
  minimax: {
    name: 'MiniMax M2.1',
    avatar: minimaxLogo,
  },

  // === DeepSeek ===
  deepseekv3: {
    name: 'DeepSeek-V3.2',
    avatar: deepseekLogo,
  },
  deepseekr1: {
    name: 'DeepSeek-R1',
    avatar: deepseekLogo,
  },

  // === Meta ===
  llama4: {
    name: 'Llama 4',
    avatar: llamaLogo,
  },
  llama: {
    name: 'Llama 2',
    avatar: llamaLogo,
  },

  // === Mistral ===
  mistrallarge: {
    name: 'Mistral Large 3',
    avatar: mistralLogo,
  },
  mistralmedium: {
    name: 'Mistral Medium 3.1',
    avatar: mistralLogo,
  },
  mistral: {
    name: 'Mixtral',
    avatar: mistralLogo,
  },

  // === Perplexity ===
  perplexitysonar: {
    name: 'Perplexity Sonar',
    avatar: pplxLogo,
  },
  perplexity: {
    name: 'Perplexity',
    avatar: pplxLogo,
  },

  // === ByteDance ===
  doubao: {
    name: 'Doubao Seed 1.8',
    avatar: doubaoLogo,
  },

  // === Alibaba ===
  qwen3plus: {
    name: 'Qwen3 Plus',
    avatar: qianwenLogo,
  },
  qwen3max: {
    name: 'Qwen3 Max',
    avatar: qianwenLogo,
  },
  qwen3vl: {
    name: 'Qwen3 VL',
    avatar: qianwenLogo,
  },
  qianwen: {
    name: 'Qianwen',
    avatar: qianwenLogo,
  },

  // === Zhipu ===
  glm47: {
    name: 'GLM-4.7',
    avatar: chatglmLogo,
  },
  chatglm: {
    name: 'ChatGLM2',
    avatar: chatglmLogo,
  },

  // === Cohere ===
  commanda: {
    name: 'Command A',
    avatar: commandaLogo,
  },

  // === Amazon ===
  amazonnova: {
    name: 'Amazon Nova',
    avatar: amazonnovaLogo,
  },

  // === Other Legacy ===
  bing: {
    name: 'Bing',
    avatar: bingLogo,
  },
  bard: {
    name: 'Bard',
    avatar: bardLogo,
  },
  vicuna: {
    name: 'Vicuna',
    avatar: vicunaLogo,
  },
  falcon: {
    name: 'Falcon',
    avatar: falconLogo,
  },
  pi: {
    name: 'Pi',
    avatar: piLogo,
  },
  wizardlm: {
    name: 'WizardLM',
    avatar: wizardlmLogo,
  },
  xunfei: {
    name: 'iFlytek Spark',
    avatar: xunfeiLogo,
  },
  baichuan: {
    name: 'Baichuan',
    avatar: baichuanLogo,
  },
  yi: {
    name: 'Yi-Chat',
    avatar: yiLogo,
  },
}

export const CHATGPT_HOME_URL = 'https://chat.openai.com'
export const CHATGPT_API_MODELS = ['gpt-3.5-turbo', 'gpt-4', 'gpt-4-turbo'] as const
export const ALL_IN_ONE_PAGE_ID = 'all'

export const DEFAULT_CHATGPT_SYSTEM_MESSAGE =
  'You are ChatGPT, a large language model trained by OpenAI. Answer as concisely as possible. Knowledge cutoff: 2021-09-01. Current date: {current_date}'

export type Layout = 1 | 2 | 3 | 4 | 'imageInput' | 'twoVertical' | 'sixGrid' // twoVertical is deprecated
