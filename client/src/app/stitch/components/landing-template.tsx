import Link from "next/link"
import {
    ArrowRight,
    Cable,
    History,
    ShieldCheck,
    Sparkles,
    Upload,
    Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { StitchScreenDefinition, StitchVariant } from "@/app/stitch/screens"

interface LandingTemplateProps {
    screen: StitchScreenDefinition
    variant: StitchVariant
}

const toolkitCards = [
    {
        title: "AI Editorial Insights",
        description: "Analyze context, tone, and hidden patterns with high-fidelity summaries.",
        icon: Sparkles,
    },
    {
        title: "Sovereign Privacy",
        description: "Enterprise-grade encryption and siloed processing for every document.",
        icon: ShieldCheck,
    },
    {
        title: "Context Persistence",
        description: "Resume conversations where you left off with durable thread memory.",
        icon: History,
    },
    {
        title: "Team Sync",
        description: "Share workspace findings and narrative highlights across your team.",
        icon: Users,
    },
    {
        title: "API Integration",
        description: "Connect Aura intelligence to existing workflows through the editorial API.",
        icon: Cable,
    },
]

const editorialFlow = [
    {
        step: "01",
        title: "Ingest",
        description: "Upload any PDF or document. Aura catalogs the entire structure instantly.",
    },
    {
        step: "02",
        title: "Inquire",
        description: "Ask complex questions in natural language and receive cited grounded answers.",
    },
    {
        step: "03",
        title: "Iterate",
        description: "Turn findings into summaries, reports, and shareable knowledge artifacts.",
    },
]

const dropZoneCopy = {
    light: "Drop your manuscript here",
    dark: "Drop your PDF here",
}

export function LandingTemplate({ screen, variant }: LandingTemplateProps) {
    const isDark = variant === "dark"

    return (
        <section
            className={cn(
                "relative overflow-hidden rounded-[2rem] p-5 sm:p-8",
                isDark
                    ? "bg-[radial-gradient(circle_at_10%_15%,#2e1f52_0%,#141b2b_45%,#070e1d_100%)] text-[#dce2f7]"
                    : "bg-[radial-gradient(circle_at_10%_20%,#ffffff_0%,#f8f1fe_48%,#f3ebf8_100%)] text-[#1d1a23]"
            )}
        >
            <div className="pointer-events-none absolute -left-14 top-18 h-56 w-56 rounded-full bg-[#8b5cf6]/20 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 bottom-10 h-64 w-64 rounded-full bg-[#6d3bd7]/20 blur-3xl" />

            <div className="relative z-10 space-y-6">
                <header className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                    <div className="space-y-4">
                        <p
                            className={cn(
                                "text-xs uppercase tracking-[0.24em]",
                                isDark ? "text-[#d0bcff]/75" : "text-[#6d3bd7]/80"
                            )}
                        >
                            AuraPDF Editorial
                        </p>
                        <h2 className="font-(family-name:--font-newsreader) text-4xl leading-tight sm:text-5xl">
                            Chat with your PDFs
                        </h2>
                        <p className={cn("max-w-2xl text-sm sm:text-base", isDark ? "text-[#dce2f7]/80" : "text-[#1d1a23]/75")}>
                            AuraPDF turns static documents into dynamic conversations. Extract insights, summarize chapters,
                            and find answers in seconds using editorial-grade intelligence.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <Link href="/user/chat">
                                <Button
                                    className={cn(
                                        "gap-2 rounded-full px-5",
                                        isDark
                                            ? "bg-linear-to-r from-[#d0bcff] to-[#a078ff] text-[#23005c] hover:brightness-105"
                                            : "bg-linear-to-r from-[#6b38d4] to-[#8455ef] text-white hover:brightness-105"
                                    )}
                                >
                                    Start Chatting Free
                                    <ArrowRight className="size-4" />
                                </Button>
                            </Link>
                            <Link href="/user/chat">
                                <Button
                                    variant="outline"
                                    className={cn(
                                        "rounded-full px-5",
                                        isDark
                                            ? "border-[#494454]/65 bg-white/5 text-[#dce2f7] hover:bg-white/10"
                                            : "border-[#cbc3d7] bg-white/70 text-[#1d1a23] hover:bg-white"
                                    )}
                                >
                                    Open Workspace
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <article
                        className={cn(
                            "rounded-3xl p-4 backdrop-blur-xl",
                            isDark ? "bg-[#2e3545]/55" : "bg-white/85"
                        )}
                    >
                        <p className="text-xs uppercase tracking-[0.2em]">Upload Intake</p>
                        <div
                            className={cn(
                                "mt-3 rounded-2xl border border-dashed px-4 py-7 text-center",
                                isDark ? "border-[#958ea0]/35 bg-[#070e1d]/65" : "border-[#cbc3d7] bg-[#ffffff]"
                            )}
                        >
                            <Upload className="mx-auto size-6" />
                            <p className="mt-3 text-sm font-semibold">{isDark ? dropZoneCopy.dark : dropZoneCopy.light}</p>
                            <p className={cn("mt-1 text-xs", isDark ? "text-[#dce2f7]/70" : "text-[#494454]")}>or click to browse from your device</p>
                            <p className={cn("mt-4 text-[11px] uppercase tracking-[0.14em]", isDark ? "text-[#d0bcff]/70" : "text-[#6d3bd7]/75")}>
                                Supports PDF, DOCX - Max 50MB
                            </p>
                        </div>
                    </article>
                </header>

                <section className="space-y-3">
                    <h3 className="font-(family-name:--font-newsreader) text-2xl sm:text-3xl">The Curator&apos;s Toolkit</h3>
                    <p className={cn("text-sm", isDark ? "text-[#dce2f7]/75" : "text-[#1d1a23]/70")}>
                        Intelligent tools designed for the modern researcher and professional.
                    </p>
                    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                        {toolkitCards.map((feature) => {
                            const Icon = feature.icon
                            return (
                                <article
                                    key={feature.title}
                                    className={cn(
                                        "rounded-2xl p-4",
                                        isDark ? "bg-[#232a3a]/70" : "bg-white/85"
                                    )}
                                >
                                    <p className="flex items-center gap-2 text-sm font-semibold">
                                        <Icon className="size-4" />
                                        {feature.title}
                                    </p>
                                    <p className={cn("mt-2 text-sm", isDark ? "text-[#dce2f7]/72" : "text-[#494454]")}>{feature.description}</p>
                                </article>
                            )
                        })}
                    </div>
                </section>

                <section
                    className={cn(
                        "rounded-3xl p-4 sm:p-5",
                        isDark ? "bg-[#141b2b]/75" : "bg-[#ffffff]/85"
                    )}
                >
                    <p className={cn("text-xs uppercase tracking-[0.22em]", isDark ? "text-[#d0bcff]/75" : "text-[#6d3bd7]/75")}>The Editorial Flow</p>
                    <div className="mt-4 grid gap-3 md:grid-cols-3">
                        {editorialFlow.map((item) => (
                            <article key={item.step} className={cn("rounded-2xl p-4", isDark ? "bg-[#070e1d]/80" : "bg-[#f8f1fe]")}>
                                <p className={cn("text-[11px] font-semibold uppercase tracking-[0.2em]", isDark ? "text-[#d0bcff]/80" : "text-[#6d3bd7]/75")}>{item.step}</p>
                                <p className="mt-2 text-lg font-semibold">{item.title}</p>
                                <p className={cn("mt-1 text-sm", isDark ? "text-[#dce2f7]/72" : "text-[#494454]")}>{item.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <footer className="flex flex-wrap items-center justify-between gap-3">
                    <p className={cn("text-sm", isDark ? "text-[#dce2f7]/78" : "text-[#1d1a23]/72")}>
                        Ready to transcend reading? Join 10,000+ researchers and professionals using AuraPDF.
                    </p>
                    <p className={cn("text-xs", isDark ? "text-[#dce2f7]/60" : "text-[#494454]")}>{screen.id}</p>
                </footer>
            </div>
        </section>
    )
}
