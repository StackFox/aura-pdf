'use client'

import * as React from 'react'
import { AlertCircle, CheckCircle2, Loader2, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { WORKSPACE_UPLOAD_EVENT } from '@/app/lib/workspace-events'

export type UploadPhase = 'idle' | 'uploading' | 'queued' | 'indexing' | 'indexed' | 'error'

export interface UploadPreviewState {
    phase: UploadPhase
    message: string
    progress: number
    fileName?: string
    previewUrl?: string
}

interface FileUploadComponentProps {
    variant?: 'light' | 'dark'
    className?: string
    onStateChange?: (state: UploadPreviewState) => void
    showUploadButton?: boolean
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000'

const INITIAL_UPLOAD_STATE: UploadPreviewState = {
    phase: 'idle',
    message: 'Select a PDF file to populate your retrieval context.',
    progress: 0,
}

const FileUploadComponent: React.FC<FileUploadComponentProps> = ({
    variant = 'light',
    className,
    onStateChange,
    showUploadButton = true,
}) => {
    const fileInputRef = React.useRef<HTMLInputElement | null>(null)
    const previewUrlRef = React.useRef<string | null>(null)
    const pollIntervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null)

    const [isUploading, setIsUploading] = React.useState(false)
    const [uploadState, setUploadState] = React.useState<UploadPreviewState>(INITIAL_UPLOAD_STATE)

    React.useEffect(() => {
        onStateChange?.(uploadState)
    }, [onStateChange, uploadState])

    const clearStatusPolling = React.useCallback(() => {
        if (!pollIntervalRef.current) {
            return
        }

        clearInterval(pollIntervalRef.current)
        pollIntervalRef.current = null
    }, [])

    const replacePreviewUrl = React.useCallback((nextUrl?: string) => {
        if (previewUrlRef.current) {
            URL.revokeObjectURL(previewUrlRef.current)
            previewUrlRef.current = null
        }

        if (nextUrl) {
            previewUrlRef.current = nextUrl
        }
    }, [])

    React.useEffect(() => {
        return () => {
            clearStatusPolling()
            replacePreviewUrl()
        }
    }, [clearStatusPolling, replacePreviewUrl])

    React.useEffect(() => {
        const handleGlobalUploadRequest = () => {
            if (isUploading) {
                return
            }

            fileInputRef.current?.click()
        }

        window.addEventListener(WORKSPACE_UPLOAD_EVENT, handleGlobalUploadRequest)

        return () => {
            window.removeEventListener(WORKSPACE_UPLOAD_EVENT, handleGlobalUploadRequest)
        }
    }, [isUploading])

    const mapQueueState = (
        queueState: string,
        progress: number,
        fileName: string,
        previewUrl: string
    ): UploadPreviewState => {
        switch (queueState) {
            case 'completed':
                return {
                    phase: 'indexed',
                    message: 'Indexing complete. Ask a question in chat.',
                    progress: 100,
                    fileName,
                    previewUrl,
                }
            case 'failed':
                return {
                    phase: 'error',
                    message: 'Indexing failed. Re-upload and try again.',
                    progress: 0,
                    fileName,
                    previewUrl,
                }
            case 'active':
                return {
                    phase: 'indexing',
                    message: `Indexing in progress... ${progress}%`,
                    progress: Math.min(Math.max(progress, 45), 99),
                    fileName,
                    previewUrl,
                }
            default:
                return {
                    phase: 'queued',
                    message: 'File queued. Waiting for indexing worker...',
                    progress: Math.min(Math.max(progress, 25), 60),
                    fileName,
                    previewUrl,
                }
        }
    }

    const startStatusPolling = React.useCallback(
        async (jobId: string, fileName: string, previewUrl: string) => {
            const poll = async () => {
                try {
                    const response = await fetch(`${API_BASE_URL}/upload/status/${jobId}`)
                    const payload = await response.json()

                    if (!response.ok) {
                        throw new Error(payload?.message ?? 'Failed to retrieve indexing status')
                    }

                    const queueState = typeof payload?.state === 'string' ? payload.state : 'waiting'
                    const progress = Number.isFinite(payload?.progress) ? Number(payload.progress) : 0
                    const nextUploadState = mapQueueState(queueState, progress, fileName, previewUrl)
                    setUploadState(nextUploadState)

                    if (queueState === 'completed' || queueState === 'failed') {
                        clearStatusPolling()
                        setIsUploading(false)
                    }
                } catch (error) {
                    clearStatusPolling()
                    setIsUploading(false)
                    const errorMessage = error instanceof Error ? error.message : 'Failed to monitor indexing status'
                    setUploadState({
                        phase: 'error',
                        message: errorMessage,
                        progress: 0,
                        fileName,
                        previewUrl,
                    })
                }
            }

            await poll()
            pollIntervalRef.current = setInterval(() => {
                void poll()
            }, 1200)
        },
        [clearStatusPolling]
    )

    const handleFileUploadButtonClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileSelected = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        event.currentTarget.value = ''

        if (!file || isUploading) {
            return
        }

        clearStatusPolling()

        const pdfBlob = new Blob([file], { type: 'application/pdf' })
        const previewUrl = URL.createObjectURL(pdfBlob)
        replacePreviewUrl(previewUrl)

        const formData = new FormData()
        formData.append('pdf', file)

        setIsUploading(true)
        setUploadState({
            phase: 'uploading',
            message: `Uploading ${file.name}...`,
            progress: 12,
            fileName: file.name,
            previewUrl,
        })

        try {
            const response = await fetch(`${API_BASE_URL}/upload/pdf`, {
                method: 'POST',
                body: formData,
            })

            const payload = await response.json()

            if (!response.ok) {
                throw new Error(payload?.message ?? 'Upload failed')
            }

            const jobId = payload?.jobId ? String(payload.jobId) : ''
            setUploadState({
                phase: 'queued',
                message: 'Upload complete. Queueing document indexing...',
                progress: 30,
                fileName: file.name,
                previewUrl,
            })

            if (!jobId) {
                setIsUploading(false)
                setUploadState({
                    phase: 'indexed',
                    message: payload?.message ?? 'Upload complete. Index status unavailable.',
                    progress: 100,
                    fileName: file.name,
                    previewUrl,
                })
                return
            }

            await startStatusPolling(jobId, file.name, previewUrl)
        } catch (error) {
            clearStatusPolling()
            setIsUploading(false)
            const errorMessage = error instanceof Error ? error.message : 'Unexpected upload error'
            setUploadState({
                phase: 'error',
                message: errorMessage,
                progress: 0,
                fileName: file.name,
                previewUrl,
            })
        }
    }

    const isDark = variant === 'dark'

    return (
        <section
            className={cn(
                'rounded-[1.75rem] border p-5',
                isDark
                    ? 'border-white/10 bg-white/5 text-white'
                    : 'border-black/10 bg-white text-black shadow-[0_20px_65px_-45px_rgba(0,0,0,0.6)]',
                className
            )}
        >
            <input
                ref={fileInputRef}
                type='file'
                accept='application/pdf'
                className='hidden'
                onChange={handleFileSelected}
            />

            <div className='space-y-4'>
                <header>
                    <h3 className='text-base font-semibold'>Document Intake</h3>
                    <p className={cn('mt-1 text-sm', isDark ? 'text-white/70' : 'text-black/65')}>
                        Upload a PDF to preview it instantly and monitor indexing in real time.
                    </p>
                </header>

                {showUploadButton ? (
                    <Button
                        type='button'
                        onClick={handleFileUploadButtonClick}
                        disabled={isUploading}
                        className='w-full justify-center gap-2'
                    >
                        {isUploading ? <Loader2 className='size-4 animate-spin' /> : <Upload className='size-4' />}
                        <span>{isUploading ? 'Uploading...' : 'Upload PDF File'}</span>
                    </Button>
                ) : (
                    <p className={cn('text-xs', isDark ? 'text-white/65' : 'text-black/65')}>
                        Use the Upload PDF button in the navbar to select a document.
                    </p>
                )}

                <div
                    className={cn(
                        'rounded-xl border px-3 py-2 text-sm',
                        uploadState.phase === 'indexed'
                            ? isDark
                                ? 'border-emerald-300/30 bg-emerald-500/10 text-emerald-200'
                                : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : uploadState.phase === 'error'
                                ? isDark
                                    ? 'border-red-300/30 bg-red-500/10 text-red-200'
                                    : 'border-red-200 bg-red-50 text-red-700'
                                : isDark
                                    ? 'border-white/15 bg-black/20 text-white/70'
                                    : 'border-black/10 bg-black/3 text-black/65'
                    )}
                >
                    <p className='flex items-start gap-2'>
                        {uploadState.phase === 'indexed' ? (
                            <CheckCircle2 className='mt-0.5 size-4 shrink-0' />
                        ) : uploadState.phase === 'error' ? (
                            <AlertCircle className='mt-0.5 size-4 shrink-0' />
                        ) : uploadState.phase === 'uploading' || uploadState.phase === 'indexing' ? (
                            <Loader2 className='mt-0.5 size-4 shrink-0 animate-spin' />
                        ) : (
                            <Upload className='mt-0.5 size-4 shrink-0' />
                        )}
                        <span>{uploadState.message}</span>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default FileUploadComponent
