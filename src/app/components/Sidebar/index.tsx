import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { useAtom } from 'jotai'
import { useCallback, useState } from 'react'
import allInOneIcon from '~/assets/all-in-one.svg'
import collapseIcon from '~/assets/icons/collapse.svg'
import layoutOneIcon from '~/assets/icons/layout-one.svg'
import layoutTwoIcon from '~/assets/icons/layout-two.svg'
import layoutThreeIcon from '~/assets/icons/layout-three.svg'
import layoutFourIcon from '~/assets/icons/layout-four.svg'
import layoutSixIcon from '~/assets/icons/layout-six.svg'
import settingIcon from '~/assets/icons/setting.svg'
import themeIcon from '~/assets/icons/theme.svg'
import { cx } from '~/utils'
import { Layout } from '~app/consts'
import { useGroupedEnabledBots } from '~app/hooks/use-enabled-bots'
import { multiPanelLayoutAtom, sidebarCollapsedAtom } from '~app/state'
import ThemeSettingModal from '../ThemeSettingModal'
import Tooltip from '../Tooltip'
import NavLink from './NavLink'

function IconButton(props: { icon: string; onClick?: () => void }) {
  return (
    <div
      className="p-[6px] rounded-[10px] w-fit cursor-pointer hover:opacity-80 bg-secondary bg-opacity-20"
      onClick={props.onClick}
    >
      <img src={props.icon} className="w-6 h-6" />
    </div>
  )
}

function Sidebar() {
  const [collapsed, setCollapsed] = useAtom(sidebarCollapsedAtom)
  const [themeSettingModalOpen, setThemeSettingModalOpen] = useState(false)
  const [layout, setLayout] = useAtom(multiPanelLayoutAtom)
  const groupedBots = useGroupedEnabledBots()

  const onLayoutChange = useCallback((v: Layout) => setLayout(v), [setLayout])

  return (
    <motion.aside
      className={cx(
        'flex flex-col bg-primary-background bg-opacity-40 overflow-hidden',
        collapsed ? 'items-center px-[15px]' : 'w-[230px] px-4',
      )}
    >
      <div className={cx('flex mt-8 gap-3 items-center', collapsed ? 'flex-col-reverse' : 'flex-row justify-between')}>
        {collapsed ? (
          <motion.span
            whileHover={{ scale: 1.1 }}
            className="select-none cursor-default"
            style={{
              fontSize: '24px',
              fontWeight: 900,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: "'STXingkai','KaiTi','STKaiti','FangSong','serif'",
              lineHeight: 1,
              filter: 'drop-shadow(0 2px 4px rgba(102,126,234,0.3))',
            }}
          >
            知
          </motion.span>
        ) : (
          <motion.div
            className="ml-1 select-none cursor-default flex items-center gap-1"
            whileHover={{ scale: 1.02 }}
          >
            <span
              style={{
                fontSize: '32px',
                fontWeight: 900,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 40%, #f093fb 70%, #5ee7df 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: "'STXingkai','KaiTi','STKaiti','FangSong','serif'",
                letterSpacing: '8px',
                lineHeight: 1,
                filter: 'drop-shadow(0 2px 6px rgba(118,75,162,0.25))',
              }}
            >
              知己
            </span>
            <span
              style={{
                fontSize: '10px',
                fontWeight: 500,
                color: 'rgba(118,75,162,0.5)',
                fontFamily: "'Inter','sans-serif'",
                letterSpacing: '1px',
                marginLeft: '-2px',
                alignSelf: 'flex-end',
                marginBottom: '2px',
              }}
            >
              AI
            </span>
          </motion.div>
        )}
        <motion.img
          src={collapseIcon}
          className={cx('w-6 h-6 cursor-pointer')}
          animate={{ rotate: collapsed ? 180 : 0 }}
          onClick={() => setCollapsed((c) => !c)}
        />
      </div>
      <div className="flex flex-col gap-[6px] mt-10 overflow-y-auto scrollbar-none">
        <NavLink to="/" text={'All-In-One'} icon={allInOneIcon} iconOnly={collapsed} />
        {!collapsed && (
          <div className="flex flex-row items-center gap-[3px] ml-2 mb-2 mt-[6px] bg-[#00000008] dark:bg-[#ffffff08] rounded-lg p-[3px]">
            {([
              { icon: layoutOneIcon, value: 1 as Layout, label: '1' },
              { icon: layoutTwoIcon, value: 2 as Layout, label: '2' },
              { icon: layoutThreeIcon, value: 3 as Layout, label: '3' },
              { icon: layoutFourIcon, value: 4 as Layout, label: '4' },
              { icon: layoutSixIcon, value: 'sixGrid' as Layout, label: '6' },
            ]).map((item) => (
              <a
                key={item.label}
                className={cx(
                  'rounded-[6px] px-[6px] py-[5px] cursor-pointer transition-all flex items-center gap-[4px] flex-1 justify-center',
                  layout === item.value
                    ? 'bg-white dark:bg-[#ffffff22] shadow-sm'
                    : 'hover:bg-[#00000008] dark:hover:bg-[#ffffff0c] opacity-60 hover:opacity-100',
                )}
                onClick={() => onLayoutChange(item.value)}
              >
                <img src={item.icon} className="w-[18px] h-[18px]" />
              </a>
            ))}
          </div>
        )}
        {groupedBots.map(({ groupName, bots }) => (
          <div key={groupName}>
            {!collapsed && (
              <div className="text-[10px] font-semibold text-secondary-text opacity-50 uppercase tracking-wider mt-3 mb-1 ml-3">
                {groupName}
              </div>
            )}
            {collapsed && <hr className="border-[#ffffff1a] my-1 w-full" />}
            {bots.map(({ botId, bot }) => (
              <NavLink
                key={botId}
                to="/chat/$botId"
                params={{ botId }}
                text={bot.name}
                icon={bot.avatar}
                iconOnly={collapsed}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-auto pt-2">
        {!collapsed && <hr className="border-[#ffffff4d]" />}
        {!collapsed && (
          <div className="flex flex-col gap-2 my-4">
            <a
              href="https://app.chathub.gg"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center rounded-[10px] px-4 py-[9px] cursor-pointer text-white font-semibold text-[13px] tracking-wide transition-opacity hover:opacity-90"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            >
              注册账号
            </a>
            <a
              href="https://app.chathub.gg"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center rounded-[10px] px-4 py-[9px] cursor-pointer font-semibold text-[13px] tracking-wide border border-primary-border text-secondary-text transition-opacity hover:opacity-70"
            >
              登录
            </a>
          </div>
        )}
        <div className={cx('flex mt-2 gap-[10px] mb-4', collapsed ? 'flex-col' : 'flex-row ')}>
          {!collapsed && (
            <Tooltip content="主题">
              <a onClick={() => setThemeSettingModalOpen(true)}>
                <IconButton icon={themeIcon} />
              </a>
            </Tooltip>
          )}
          <Tooltip content="设置">
            <Link to="/setting">
              <IconButton icon={settingIcon} />
            </Link>
          </Tooltip>
        </div>
      </div>
      <ThemeSettingModal open={themeSettingModalOpen} onClose={() => setThemeSettingModalOpen(false)} />
    </motion.aside>
  )
}

export default Sidebar
