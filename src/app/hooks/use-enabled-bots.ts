import useSWR from 'swr/immutable'
import { BotId } from '~app/bots'
import { BOT_GROUPS, CHATBOTS } from '~app/consts'
import { getUserConfig } from '~services/user-config'

export interface BotEntry {
  botId: BotId
  bot: { name: string; avatar: string }
}

export interface GroupedBots {
  groupName: string
  bots: BotEntry[]
}

export function useEnabledBots() {
  const query = useSWR('enabled-bots', async () => {
    const { enabledBots } = await getUserConfig()
    return Object.keys(CHATBOTS)
      .filter((botId) => enabledBots.includes(botId as BotId))
      .map((botId) => {
        const bid = botId as BotId
        return { botId: bid, bot: CHATBOTS[bid] }
      })
  })
  return query.data || []
}

export function useGroupedEnabledBots() {
  const query = useSWR('grouped-enabled-bots', async () => {
    const { enabledBots } = await getUserConfig()
    const enabledSet = new Set(enabledBots)
    const groups: GroupedBots[] = []

    for (const group of BOT_GROUPS) {
      const bots = group.bots
        .filter((botId) => enabledSet.has(botId) && CHATBOTS[botId])
        .map((botId) => ({ botId, bot: CHATBOTS[botId] }))
      if (bots.length > 0) {
        groups.push({ groupName: group.name, bots })
      }
    }

    return groups
  })
  return query.data || []
}
