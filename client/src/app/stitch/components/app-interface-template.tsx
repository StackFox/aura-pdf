'use client'

import * as React from 'react'
import {
    Clock3,
    GripVertical,
    Layers3,
    PanelLeftClose,
    PanelLeftOpen,
    Settings,
    Sparkles,
    Star,
} from 'lucide-react'
import ChatComponent from '@/app/components/chat'
import FileUploadComponent, { type UploadPreviewState } from '@/app/components/file-upload'
import {
    WORKSPACE_ARCHIVE_EVENT,
    WORKSPACE_SETTINGS_EVENT,
} from '@/app/lib/workspace-events'
import { cn } from '@/lib/utils'
import type { StitchScreenDefinition, StitchVariant } from '@/app/stitch/screens'

interface AppInterfaceTemplateProps {
    screen: StitchScreenDefinition
    variant: StitchVariant
    userLabel?: string
    fullScreen?: boolean
    className?: string
}

const INITIAL_PREVIEW_STATE: UploadPreviewState = {
    phase: 'idle',
    message: 'Upload a PDF to begin indexing and preview.',
    progress: 0,
}

const SIDEBAR_ITEMS = [
    { id: 'insights', label: 'Insights', icon: Sparkles },
    { id: 'documents', label: 'Documents', icon: Layers3 },
    { id: 'history', label: 'History', icon: Clock3 },
    { id: 'favorites', label: 'Favorites', icon: Star },
] as const

export function AppInterfaceTemplate({
    screen,
    variant,
    userLabel,
    fullScreen = false,
    className,
}: AppInterfaceTemplateProps) {
    const isDark = variant === 'dark'
    const [uploadState, setUploadState] = React.useState<UploadPreviewState>(INITIAL_PREVIEW_STATE)
    const [leftPanePercent, setLeftPanePercent] = React.useState(44)
    const [workspaceSignal, setWorkspaceSignal] = React.useState('Workspace synced')
    const [isSidebarExpanded, setIsSidebarExpanded] = React.useState(false)
    const [activeSidebarItem, setActiveSidebarItem] = React.useState<(typeof SIDEBAR_ITEMS)[number]['id']>('insights')

    const splitContainerRef = React.useRef<HTMLDivElement | null>(null)
    const isResizingRef = React.useRef(false)

    const progress = Math.min(Math.max(uploadState.progress, 0), 100)
    const hasPreview = Boolean(uploadState.previewUrl)
    const fileName = uploadState.fileName ?? 'No document uploaded yet'

    React.useEffect(() => {
        const handleArchiveRequest = () => {
            setWorkspaceSignal('Archive action requested')
            setActiveSidebarItem('history')
        }
        const handleSettingsRequest = () => {
            setWorkspaceSignal('Settings action requested')
            setActiveSidebarItem('insights')
        }

        window.addEventListener(WORKSPACE_ARCHIVE_EVENT, handleArchiveRequest)
        window.addEventListener(WORKSPACE_SETTINGS_EVENT, handleSettingsRequest)

        return () => {
            window.removeEventListener(WORKSPACE_ARCHIVE_EVENT, handleArchiveRequest)
            window.removeEventListener(WORKSPACE_SETTINGS_EVENT, handleSettingsRequest)
        }
    }, [])

    React.useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            if (!isResizingRef.current || !splitContainerRef.current) {
                return
            }

            const bounds = splitContainerRef.current.getBoundingClientRect()
            const relativeX = event.clientX - bounds.left
            const nextPercent = (relativeX / bounds.width) * 100
            const clampedPercent = Math.min(Math.max(nextPercent, 28), 68)
            setLeftPanePercent(clampedPercent)
        }

        const handleMouseUp = () => {
            if (!isResizingRef.current) {
                return
            }

            isResizingRef.current = false
            document.body.style.cursor = ''
            document.body.style.userSelect = ''
        }

        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('mouseup', handleMouseUp)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('mouseup', handleMouseUp)
        }
    }, [])

    const startResizing = () => {
        isResizingRef.current = true
        document.body.style.cursor = 'col-resize'
        document.body.style.userSelect = 'none'
    }

    const handleSidebarSettingsClick = () => {
        window.dispatchEvent(new Event(WORKSPACE_SETTINGS_EVENT))
    }

    return (
        <section
            className={cn(
                'flex flex-col h-full min-h-0 overflow-hidden',
                !fullScreen && 'rounded-[2rem]',
                isDark ? 'text-[#dce2f7]' : 'text-[#1d1a23]',
                className
            )}
        >
            <div className={cn('flex flex-1 min-h-0 gap-3 overflow-hidden p-2 sm:p-3', fullScreen && 'sm:p-4')}>
                <aside
                    className={cn(
                        'flex h-full shrink-0 flex-col justify-between rounded-2xl border p-2 transition-[width] duration-200',
                        isSidebarExpanded ? 'w-64' : 'w-16',
                        isDark ? 'border-white/10 bg-[#090f1f]/95' : 'border-black/10 bg-[#111319] text-white'
                    )}
                >
                    <div className='space-y-2'>
                        <button
                            type='button'
                            onClick={() => setIsSidebarExpanded((prev) => !prev)}
                            className={cn(
                                'flex w-full items-center rounded-lg px-2 py-2 text-sm transition',
                                isDark ? 'text-[#dce2f7] hover:bg-white/10' : 'text-white hover:bg-white/10'
                            )}
                            aria-label={isSidebarExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
                        >
                            {isSidebarExpanded ? <PanelLeftClose className='size-4' /> : <PanelLeftOpen className='size-4' />}
                            {isSidebarExpanded ? <span className='ml-2 text-xs uppercase tracking-[0.16em]'>Collapse</span> : null}
                        </button>

                        <nav className='space-y-1'>
                            {SIDEBAR_ITEMS.map((item) => {
                                const Icon = item.icon
                                const isActive = item.id === activeSidebarItem
                                return (
                                    <button
                                        key={item.id}
                                        type='button'
                                        onClick={() => setActiveSidebarItem(item.id)}
                                        className={cn(
                                            'flex w-full items-center rounded-lg px-2 py-2 text-sm transition',
                                            isActive ? 'bg-white/18 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
                                        )}
                                        aria-label={item.label}
                                    >
                                        <Icon className='size-4 shrink-0' />
                                        {isSidebarExpanded ? <span className='ml-2'>{item.label}</span> : null}
                                    </button>
                                )
                            })}
                        </nav>
                    </div>

                    <div className='space-y-2'>
                        <div className='hidden'>
                            <FileUploadComponent variant={variant} onStateChange={setUploadState} showUploadButton={false} />
                        </div>

                        {isSidebarExpanded ? (
                            <section
                                className={cn(
                                    'rounded-xl border p-3 text-xs',
                                    isDark ? 'border-white/10 bg-[#131d33]' : 'border-white/10 bg-white/10'
                                )}
                            >
                                <p className='uppercase tracking-[0.18em] text-white/70'>Workspace Status</p>
                                <p className='mt-2 truncate text-sm font-semibold text-white'>{fileName}</p>
                                <div className='mt-2 h-1.5 overflow-hidden rounded-full bg-white/15'>
                                    <div className='h-full rounded-full bg-[#d0bcff] transition-all duration-300' style={{ width: `${progress}%` }} />
                                </div>
                                <p className='mt-2 text-white/75'>
                                    {uploadState.phase.toUpperCase()} {progress}%
                                </p>
                                <p className='mt-1 line-clamp-3 text-white/70'>{uploadState.message}</p>
                                <p className='mt-2 text-[11px] uppercase tracking-[0.12em] text-white/60'>
                                    {screen.title}{userLabel ? ` · ${userLabel}` : ''}
                                </p>
                                <p className='mt-1 text-[11px] text-white/60'>{workspaceSignal}</p>
                            </section>
                        ) : null}

                        <button
                            type='button'
                            onClick={handleSidebarSettingsClick}
                            className='flex w-full items-center rounded-lg px-2 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white'
                            aria-label='Settings'
                        >
                            <Settings className='size-4 shrink-0' />
                            {isSidebarExpanded ? <span className='ml-2'>Settings</span> : null}
                        </button>
                    </div>
                </aside>

                <div
                    ref={splitContainerRef}
                    style={{ ['--left-pane-size' as string]: `${leftPanePercent}%` }}
                    className={cn(
                        'flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border lg:flex-row',
                        isDark ? 'border-white/10 bg-[#141b2b]/70' : 'border-black/10 bg-white/85'
                    )}
                >
                    <section
                        className={cn(
                            'min-h-0 overflow-hidden lg:w-[calc(var(--left-pane-size)-0.25rem)] lg:flex-none',
                            !hasPreview && 'grid place-items-center'
                        )}
                    >
                        <div className='flex h-full min-h-0 flex-col'>
                            <header className={cn('border-b px-3 py-2', isDark ? 'border-white/10' : 'border-black/10')}>
                                <p className='truncate text-sm font-semibold'>{fileName}</p>
                                <p className={cn('text-xs', isDark ? 'text-[#dce2f7]/72' : 'text-[#494454]')}>
                                    {uploadState.phase === 'indexed'
                                        ? 'Indexed 100% · citations ready'
                                        : `${uploadState.phase.toUpperCase()} ${progress}% · ${uploadState.message}`}
                                </p>
                            </header>

                            {hasPreview ? (
                                <div className='min-h-0 flex-1 p-2'>
                                    <iframe
                                        src={`${uploadState.previewUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                                        title='Uploaded PDF preview'
                                        className={cn(
                                            'h-full w-full rounded-lg border',
                                            isDark ? 'border-white/15 bg-white' : 'border-black/10 bg-white'
                                        )}
                                    />
                                </div>
                            ) : (
                                <div
                                    className={cn(
                                        'm-3 rounded-xl border border-dashed p-4 text-center text-sm',
                                        isDark ? 'border-white/20 text-[#dce2f7]/75' : 'border-black/15 text-[#494454]'
                                    )}
                                >
                                    Upload a document from the navbar. The PDF preview will appear here.
                                </div>
                            )}
                        </div>
                    </section>

                    <div
                        role='separator'
                        aria-orientation='vertical'
                        aria-label='Resize preview and chat panes'
                        className={cn(
                            'hidden w-2 cursor-col-resize items-center justify-center lg:flex',
                            isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'
                        )}
                        onMouseDown={startResizing}
                    >
                        <GripVertical className='size-4 opacity-60' />
                    </div>

                    <section className='min-w-0 flex-1 overflow-hidden'>
                        <ChatComponent variant={variant} className='h-full min-h-0 rounded-none border-0 shadow-none' />
                    </section>
                </div>
            </div>
        </section>
    )
}
