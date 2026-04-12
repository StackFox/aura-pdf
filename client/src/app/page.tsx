import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Home() {
    return (
        <main className='h-full overflow-hidden'>
            <div className='mx-auto grid h-full w-full max-w-7xl items-center gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10'>
                <section>
                    <p className='text-xs uppercase tracking-[0.24em] text-[#6d3bd7]/80 dark:text-[#d0bcff]/80'>
                        AuraPDF Editorial Intelligence
                    </p>
                    <h1 className='mt-4 text-5xl font-black leading-[0.92] text-[#1d1a23] sm:text-6xl lg:text-7xl dark:text-[#dce2f7]'>
                        CHAT WITH
                        <br />
                        YOUR PDFS.
                        <br />
                        INSTANTLY.
                    </h1>
                    <p className='mt-5 max-w-xl text-base text-[#494454] sm:text-lg dark:text-[#dce2f7]/80'>
                        Turn static documents into conversational knowledge. Upload, index, preview, and ask grounded
                        questions with citation-aware answers.
                    </p>
                    <div className='mt-7 flex flex-wrap items-center gap-3'>
                        <Link
                            href='/user/chat'
                            className='inline-flex items-center gap-2 rounded-full bg-black px-5 py-2 text-sm font-semibold text-white transition hover:bg-black/85 dark:bg-[#d0bcff] dark:text-[#23005c] dark:hover:bg-[#e9ddff]'
                        >
                            Open Workspace
                            <ArrowRight className='size-4' />
                        </Link>
                        <span className='rounded-full border border-black/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#494454] dark:border-white/20 dark:text-[#dce2f7]/80'>
                            Privacy-first retrieval workflow
                        </span>
                    </div>
                </section>

                <section className='rounded-3xl border border-black/10 bg-white/85 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#2e3545]/55'>
                    <div className='grid gap-3 sm:grid-cols-3'>
                        <article className='rounded-2xl bg-[#f8f1fe] p-3 dark:bg-[#141b2b]'>
                            <p className='text-xs uppercase tracking-[0.16em] text-[#6d3bd7]/80 dark:text-[#d0bcff]/80'>01</p>
                            <p className='mt-2 text-sm font-semibold text-[#1d1a23] dark:text-[#dce2f7]'>Upload</p>
                            <p className='mt-1 text-xs text-[#494454] dark:text-[#dce2f7]/75'>Queue and preview your document.</p>
                        </article>
                        <article className='rounded-2xl bg-[#f8f1fe] p-3 dark:bg-[#141b2b]'>
                            <p className='text-xs uppercase tracking-[0.16em] text-[#6d3bd7]/80 dark:text-[#d0bcff]/80'>02</p>
                            <p className='mt-2 text-sm font-semibold text-[#1d1a23] dark:text-[#dce2f7]'>Index</p>
                            <p className='mt-1 text-xs text-[#494454] dark:text-[#dce2f7]/75'>Track chunking and embedding progress.</p>
                        </article>
                        <article className='rounded-2xl bg-[#f8f1fe] p-3 dark:bg-[#141b2b]'>
                            <p className='text-xs uppercase tracking-[0.16em] text-[#6d3bd7]/80 dark:text-[#d0bcff]/80'>03</p>
                            <p className='mt-2 text-sm font-semibold text-[#1d1a23] dark:text-[#dce2f7]'>Chat</p>
                            <p className='mt-1 text-xs text-[#494454] dark:text-[#dce2f7]/75'>Ask questions and receive formatted answers.</p>
                        </article>
                    </div>
                </section>
            </div>
        </main>
    )
}
