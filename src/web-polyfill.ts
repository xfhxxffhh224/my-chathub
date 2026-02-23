// Web-compatible polyfill for webextension-polyfill
// Uses localStorage/sessionStorage to simulate Browser.storage APIs

const SYNC_PREFIX = '__chathub_sync__'
const LOCAL_PREFIX = '__chathub_local__'

function createStorageArea(prefix: string) {
  return {
    async get(keys: string | string[] | Record<string, unknown> | null): Promise<Record<string, unknown>> {
      const result: Record<string, unknown> = {}
      if (keys === null) {
        // Return all keys with this prefix
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i)
          if (key && key.startsWith(prefix)) {
            const realKey = key.slice(prefix.length)
            try {
              result[realKey] = JSON.parse(localStorage.getItem(key)!)
            } catch {
              result[realKey] = localStorage.getItem(key)
            }
          }
        }
        return result
      }
      const keyList = typeof keys === 'string' ? [keys] : Array.isArray(keys) ? keys : Object.keys(keys)
      const defaults = typeof keys === 'object' && !Array.isArray(keys) ? keys : {}
      for (const key of keyList) {
        const stored = localStorage.getItem(prefix + key)
        if (stored !== null) {
          try {
            result[key] = JSON.parse(stored)
          } catch {
            result[key] = stored
          }
        } else if (defaults && key in defaults) {
          result[key] = (defaults as Record<string, unknown>)[key]
        }
      }
      return result
    },
    async set(items: Record<string, unknown>): Promise<void> {
      for (const [key, value] of Object.entries(items)) {
        localStorage.setItem(prefix + key, JSON.stringify(value))
      }
    },
    async remove(keys: string | string[]): Promise<void> {
      const keyList = typeof keys === 'string' ? [keys] : keys
      for (const key of keyList) {
        localStorage.removeItem(prefix + key)
      }
    },
    async clear(): Promise<void> {
      const toRemove: string[] = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith(prefix)) {
          toRemove.push(key)
        }
      }
      toRemove.forEach((key) => localStorage.removeItem(key))
    },
    onChanged: {
      addListener: () => {},
      removeListener: () => {},
      hasListener: () => false,
    },
  }
}

function createEventTarget() {
  return {
    addListener: () => {},
    removeListener: () => {},
    hasListener: () => false,
  }
}

function createPort() {
  return {
    onMessage: createEventTarget(),
    onDisconnect: createEventTarget(),
    postMessage: () => {},
    disconnect: () => {},
    name: '',
  }
}

const Browser = {
  storage: {
    sync: createStorageArea(SYNC_PREFIX),
    local: createStorageArea(LOCAL_PREFIX),
    session: createStorageArea('__chathub_session__'),
    onChanged: createEventTarget(),
  },
  runtime: {
    getManifest: () => ({
      version: '1.45.7',
      name: 'ChatHub',
      description: 'ChatHub - All-in-one chatbot client',
    }),
    getURL: (path: string) => path.startsWith('/') ? path : '/' + path,
    sendMessage: async () => {},
    onMessage: createEventTarget(),
    onConnect: createEventTarget(),
    onInstalled: createEventTarget(),
    id: 'chathub-web',
  },
  permissions: {
    contains: async () => true,
    request: async () => true,
    getAll: async () => ({ permissions: [], origins: [] }),
    remove: async () => true,
    onAdded: createEventTarget(),
    onRemoved: createEventTarget(),
  },
  tabs: {
    query: async () => [],
    create: async (options: { url?: string }) => {
      if (options?.url) {
        window.open(options.url, '_blank')
      }
      return { id: 1 }
    },
    sendMessage: async () => {},
    connect: () => createPort(),
    reload: async () => {},
    getZoom: async () => 1,
    setZoom: async () => {},
    onUpdated: createEventTarget(),
    onRemoved: createEventTarget(),
  },
  commands: {
    getAll: async () => [],
  },
  action: {
    onClicked: createEventTarget(),
  },
  scripting: {
    executeScript: async () => [],
  },
  declarativeNetRequest: {
    updateDynamicRules: async () => {},
  },
}

export default Browser
