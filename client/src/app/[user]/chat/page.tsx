'use client'

import { useEffect, useState } from 'react'
import { AppInterfaceTemplate } from '@/app/stitch/components/app-interface-template'
import { getStitchScreen } from '@/app/stitch/screens'

interface UserChatPageProps {
    params: {
        user: string
    }
}

export default function UserChatPage({ params }: UserChatPageProps) {
    const [isDark, setIsDark] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true)
        const checkTheme = () => setIsDark(document.documentElement.classList.contains('dark'))
        checkTheme()

        const observer = new MutationObserver(checkTheme)
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

        return () => observer.disconnect()
    }, [])

    const lightInterface =
        getStitchScreen('app-interface-light-alt') ??
        getStitchScreen('app-interface-light') ??
        getStitchScreen('app-interface')

    const darkInterface =
        getStitchScreen('app-interface-dark') ??
        lightInterface

    const screenDef = isDark ? darkInterface : lightInterface

    if (!screenDef || !mounted) {
        return <div className="h-full min-h-0 bg-transparent" />
    }

    return (
        <main className='h-full min-h-0 overflow-hidden'>
            <AppInterfaceTemplate screen={screenDef} variant={isDark ? 'dark' : 'light'} userLabel={params.user} fullScreen />
        </main>
    )
}
