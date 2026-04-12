'use client'

import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'aura-theme'

function applyTheme(theme: Theme) {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
}

function resolveInitialTheme(): Theme {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') {
        return stored
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

interface ThemeToggleProps {
    className?: string
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
    const [theme, setTheme] = React.useState<Theme>('light')
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        const initialTheme = resolveInitialTheme()
        setTheme(initialTheme)
        applyTheme(initialTheme)
        setMounted(true)
    }, [])

    const handleToggle = () => {
        const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'
        setTheme(nextTheme)
        applyTheme(nextTheme)
        localStorage.setItem(STORAGE_KEY, nextTheme)
    }

    return (
        <Button
            type='button'
            variant='outline'
            size='sm'
            aria-label='Toggle dark mode'
            onClick={handleToggle}
            className={cn(
                'rounded-full border-black/20 bg-transparent text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10',
                className
            )}
        >
            {mounted && theme === 'dark' ? <Sun className='size-4' /> : <Moon className='size-4' />}
            <span>{mounted && theme === 'dark' ? 'Light' : 'Dark'}</span>
        </Button>
    )
}

export default ThemeToggle
