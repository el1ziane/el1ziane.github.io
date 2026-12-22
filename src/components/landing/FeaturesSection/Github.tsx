import Translate from '@docusaurus/Translate'
import GitHubCalendar from 'react-github-calendar'

import { useColorMode } from '@docusaurus/theme-common'
import { Icon } from '@iconify/react'
import React from 'react'

interface GithubProps {
  className?: string
}

export default function Github({ className }: GithubProps) {
  const { isDarkTheme } = useColorMode()

  return (
    <div className={className}>
      <h2 className="mb-2 flex items-center justify-center gap-1 text-base md:justify-start md:px-4">
        <Icon icon="ri:github-line" />
        <Translate id="homepage.feature.github.title">Github</Translate>
      </h2>
      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-background">
        <GitHubCalendar username="el1ziane" blockSize={11} colorScheme={isDarkTheme ? 'dark' : 'light'} />
      </div>
    </div>
  )
}
