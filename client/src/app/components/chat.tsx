'use client'

import * as React from 'react'
import { Bot, Loader2, SendHorizontal, User } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Doc {
    pageContent?: string
    metadata?: {
        page?: number
        loc?: {
            pageNumber?: number
        }
        source?: string
    }
}

interface IMessage {
    id: string
    role: 'assistant' | 'user'
    content: string
    documents?: Doc[]
    error?: boolean
}

interface ChatComponentProps {
    variant?: 'light' | 'dark'
    className?: string
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000'

const formatMessageContent = (content: string) =>
    content
        .replace(/\\n/g, '\n')
        .replace(/\r\n/g, '\n')
        .trim()

const ChatComponent: React.FC<ChatComponentProps> = ({ variant = 'light', className }) => {
    const [message, setMessage] = React.useState('')
    const [messages, setMessages] = React.useState<IMessage[]>([])
    const [isSubmitting, setIsSubmitting] = React.useState(false)

    const handleSendChatMessage = async () => {
        const trimmed = message.trim()
        if (!trimmed || isSubmitting) {
            return
        }

        setMessage('')
        setMessages((prev) => [
            ...prev,
            {
                id: `user-${Date.now()}`,
                role: 'user',
                content: trimmed,
            },
        ])
        setIsSubmitting(true)

        try {
            const response = await fetch(`${API_BASE_URL}/chat?message=${encodeURIComponent(trimmed)}`)
            const payload = await response.json()

            if (!response.ok) {
                throw new Error(payload?.error ?? 'Failed to fetch an assistant response')
            }

            setMessages((prev) => [
                ...prev,
                {
                    id: `assistant-${Date.now()}`,
                    role: 'assistant',
                    content: payload?.answer ?? payload?.message ?? 'No response body was returned.',
                    documents: payload?.docs,
                },
            ])
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unexpected chat error'
            setMessages((prev) => [
                ...prev,
                {
                    id: `assistant-error-${Date.now()}`,
                    role: 'assistant',
                    content: errorMessage,
                    error: true,
                },
            ])
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        void handleSendChatMessage()
    }

    const isDark = variant === 'dark'

    return (
        <section
            className={cn(
                'flex h-full min-h-0 flex-col overflow-hidden rounded-[1.75rem] border',
                isDark
                    ? 'border-white/10 bg-black/40 text-white'
                    : 'border-black/10 bg-white/80 text-black shadow-[0_20px_65px_-45px_rgba(0,0,0,0.6)]',
                className
            )}
        >
            <header
                className={cn(
                    'flex items-center justify-between border-b px-5 py-2',
                    isDark ? 'border-white/10' : 'border-black/10'
                )}
            >
                <div>
                    <p className='text-sm font-semibold leading-tight'>Retrieval Chat</p>
                    <p className={cn('text-xs leading-tight', isDark ? 'text-white/65' : 'text-black/60')}>
                        Ask questions against your uploaded PDF context.
                    </p>
                </div>
            </header>

            <div className='min-h-0 flex-1 overflow-y-auto px-3 py-2 sm:px-4'>
                {messages.length === 0 ? (
                    <div
                        className={cn(
                            'rounded-2xl border border-dashed p-4 text-sm',
                            isDark ? 'border-white/15 text-white/65' : 'border-black/15 text-black/60'
                        )}
                    >
                        Upload a PDF, then ask a question to start a grounded conversation.
                    </div>
                ) : (
                    <div className='space-y-3'>
                        {messages.map((item) => (
                            <article
                                key={item.id}
                                className={cn(
                                    'max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                                    item.role === 'user'
                                        ? 'ml-auto bg-primary text-primary-foreground'
                                        : item.error
                                            ? isDark
                                                ? 'bg-red-500/20 text-red-100'
                                                : 'bg-red-50 text-red-700'
                                            : isDark
                                                ? 'bg-white/10 text-white'
                                                : 'bg-black/5 text-black'
                                )}
                            >
                                <div className='mb-1 flex items-center gap-1.5 text-xs font-semibold opacity-85'>
                                    {item.role === 'user' ? <User className='size-3.5' /> : <Bot className='size-3.5' />}
                                    {item.role === 'user' ? 'You' : 'Assistant'}
                                </div>

                                {item.role === 'assistant' && !item.error ? (
                                    <div className='[&>p]:mb-2 [&>p:last-child]:mb-0 [&>ul]:mb-2 [&>ul]:list-disc [&>ul]:space-y-1 [&>ul]:pl-4 [&>ol]:mb-2 [&>ol]:list-decimal [&>ol]:space-y-1 [&>ol]:pl-4 [&_code]:rounded [&_code]:bg-black/10 [&_code]:px-1 [&_code]:py-0.5 [&_pre]:mb-2 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-black/10 [&_pre]:p-2 [&_pre]:text-xs dark:[&_code]:bg-white/15 dark:[&_pre]:bg-white/15'>
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                            {formatMessageContent(item.content)}
                                        </ReactMarkdown>
                                    </div>
                                ) : (
                                    <p className='whitespace-pre-wrap'>{formatMessageContent(item.content)}</p>
                                )}

                                {item.documents && item.documents.length > 0 ? (
                                    <details
                                        className={cn(
                                            'mt-3 rounded-lg border px-3 py-2 text-xs',
                                            isDark ? 'border-white/15 bg-black/20' : 'border-black/10 bg-white/70'
                                        )}
                                    >
                                        <summary className='cursor-pointer font-medium'>
                                            Context snippets ({item.documents.length})
                                        </summary>
                                        <ul className='mt-2 space-y-2'>
                                            {item.documents.slice(0, 3).map((doc, index) => {
                                                const page = doc.metadata?.page ?? doc.metadata?.loc?.pageNumber ?? 'unknown'
                                                return (
                                                    <li key={`${item.id}-${index}`} className='space-y-1'>
                                                        <p className='font-semibold'>Page {page}</p>
                                                        <p className='line-clamp-3 opacity-85'>{doc.pageContent ?? 'No snippet available'}</p>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    </details>
                                ) : null}
                            </article>
                        ))}
                    </div>
                )}
            </div>

            <form
                onSubmit={handleSubmit}
                className={cn('border-t bg-inherit px-3 py-2 sm:px-4', isDark ? 'border-white/10' : 'border-black/10')}
            >
                <label htmlFor='aura-chat-query' className='mb-1 block text-xs font-medium opacity-80'>
                    Type your query
                </label>
                <div className='flex items-center gap-2'>
                    <Input
                        id='aura-chat-query'
                        type='text'
                        value={message}
                        placeholder='Type your query about the uploaded document...'
                        disabled={isSubmitting}
                        onChange={(event) => setMessage(event.target.value)}
                        className={cn(
                            'h-11 border-black/15 bg-white',
                            isDark && 'border-white/20 bg-white/5 text-white placeholder:text-white/45'
                        )}
                    />
                    <Button type='submit' disabled={isSubmitting || !message.trim()} className='min-w-20'>
                        {isSubmitting ? <Loader2 className='size-4 animate-spin' /> : <SendHorizontal className='size-4' />}
                        <span>{isSubmitting ? 'Sending' : 'Send'}</span>
                    </Button>
                </div>
            </form>
        </section>
    )
}

export default ChatComponent
