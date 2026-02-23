import {
  autoUpdate,
  flip,
  FloatingPortal,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
} from '@floating-ui/react'
import { FC, ReactNode, useState } from 'react'
import checkIcon from '~/assets/icons/check.svg'
import { BotId } from '~app/bots'
import { useGroupedEnabledBots } from '~app/hooks/use-enabled-bots'

interface Props {
  triggerNode: ReactNode
  selectedBotId: BotId
  onChange: (botId: BotId) => void
}

const SwitchBotDropdown: FC<Props> = (props) => {
  const groupedBots = useGroupedEnabledBots()
  const [isOpen, setIsOpen] = useState(false)

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: 'bottom-start',
    middleware: [offset(4), flip({ fallbackPlacements: ['top-start', 'bottom-end', 'top-end'] }), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  })

  const click = useClick(context)
  const dismiss = useDismiss(context)
  const { getReferenceProps, getFloatingProps } = useInteractions([click, dismiss])

  return (
    <div className="relative inline-block text-left h-5">
      <div ref={refs.setReference} {...getReferenceProps()} className="flex cursor-pointer">
        {props.triggerNode}
      </div>
      {isOpen && (
        <FloatingPortal>
          <div
            ref={refs.setFloating}
            style={floatingStyles}
            {...getFloatingProps()}
            className="z-50 py-1 rounded-lg bg-secondary shadow-lg focus:outline-none max-h-[350px] overflow-y-auto min-w-[220px] border border-primary-border"
          >
            {groupedBots.map(({ groupName, bots }) => (
              <div key={groupName}>
                <div className="px-3 py-[6px] text-[11px] font-semibold text-secondary-text opacity-60 uppercase tracking-wider select-none">
                  {groupName}
                </div>
                {bots.map(({ botId, bot }) => {
                  const isSelected = botId === props.selectedBotId
                  return (
                    <div
                      key={botId}
                      className={`px-3 py-[6px] cursor-pointer flex flex-row items-center gap-2 pr-4 hover:bg-primary-blue hover:text-white ${isSelected ? 'text-primary-blue font-medium' : 'text-secondary-text'}`}
                      onClick={() => {
                        if (!isSelected) {
                          props.onChange(botId)
                        }
                        setIsOpen(false)
                      }}
                    >
                      <div className="w-4 h-4 shrink-0">
                        <img src={bot.avatar} className="w-4 h-4 rounded-sm" />
                      </div>
                      <p className="text-[13px] whitespace-nowrap flex-1">{bot.name}</p>
                      {isSelected && (
                        <img src={checkIcon} className="w-4 h-4 shrink-0" />
                      )}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </FloatingPortal>
      )}
    </div>
  )
}

export default SwitchBotDropdown
