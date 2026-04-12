'use client'

import { Archive, Settings2, Upload } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
    WORKSPACE_ARCHIVE_EVENT,
    WORKSPACE_SETTINGS_EVENT,
    WORKSPACE_UPLOAD_EVENT,
} from '@/app/lib/workspace-events'

interface WorkspaceNavbarActionsProps {
    className?: string
}

const WorkspaceNavbarActions: React.FC<WorkspaceNavbarActionsProps> = ({ className }) => {
    const pathname = usePathname()
    const isChatRoute = pathname?.includes('/chat')

    const fireWorkspaceEvent = (eventName: string) => {
        window.dispatchEvent(new Event(eventName))
    }

    if (!isChatRoute) {
        return null
    }

    return (
        <div className={cn('flex items-center gap-2', className)}>
            <Button
                type='button'
                variant='outline'
                size='sm'
                onClick={() => fireWorkspaceEvent(WORKSPACE_UPLOAD_EVENT)}
                className='rounded-full border-black/20 bg-transparent text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10'
            >
                <Upload className='size-4' />
                <span>Upload PDF</span>
            </Button>
            <Button
                type='button'
                variant='outline'
                size='sm'
                onClick={() => fireWorkspaceEvent(WORKSPACE_ARCHIVE_EVENT)}
                className='rounded-full border-black/20 bg-transparent text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10'
            >
                <Archive className='size-4' />
                <span>Archive</span>
            </Button>
            <Button
                type='button'
                variant='outline'
                size='sm'
                onClick={() => fireWorkspaceEvent(WORKSPACE_SETTINGS_EVENT)}
                className='rounded-full border-black/20 bg-transparent text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10'
            >
                <Settings2 className='size-4' />
                <span>Settings</span>
            </Button>
        </div>
    )
}

export default WorkspaceNavbarActions
