import { Bell, Layers, PaintBucket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { StitchScreenDefinition, StitchVariant } from "@/app/stitch/screens"

interface DesignSystemTemplateProps {
    screen: StitchScreenDefinition
    variant: StitchVariant
}

const specByVariant = {
    light: {
        title: "Aura Editorial",
        bodyFont: "Inter",
        headlineFont: "Newsreader",
        roundness: "ROUND_FOUR",
        colors: [
            { token: "surface", value: "#fef7ff", usage: "Base page surface" },
            { token: "surface_container_low", value: "#f8f1fe", usage: "Section scaffolding" },
            { token: "surface_container_lowest", value: "#ffffff", usage: "Raised cards" },
            { token: "primary", value: "#6b38d4", usage: "Main CTA" },
            { token: "primary_container", value: "#8455ef", usage: "Gradient depth" },
            { token: "outline_variant", value: "#cbc3d7", usage: "Ghost border" },
        ],
        guidance: [
            "Use tonal surface shifts instead of hard dividing lines.",
            "Pair Newsreader headlines with Inter UI copy for editorial contrast.",
            "Use soft ambient shadows and avoid default harsh shadows.",
        ],
    },
    dark: {
        title: "Aura Amethyst",
        bodyFont: "Inter",
        headlineFont: "Inter",
        roundness: "ROUND_EIGHT",
        colors: [
            { token: "surface", value: "#0c1322", usage: "Base app shell" },
            { token: "surface_container_low", value: "#141b2b", usage: "Structural shell" },
            { token: "surface_container_lowest", value: "#070e1d", usage: "Deep cards" },
            { token: "surface_container_highest", value: "#2e3545", usage: "Glass overlays" },
            { token: "primary", value: "#d0bcff", usage: "Action energy" },
            { token: "primary_container", value: "#a078ff", usage: "Focused accents" },
        ],
        guidance: [
            "Use glassmorphism for floating controls and chips.",
            "Keep section boundaries no-line unless accessibility requires ghost borders.",
            "Use wide diffused ambient shadows for depth.",
        ],
    },
} as const

const typeScale = [
    { label: "Display", className: "text-3xl sm:text-4xl font-semibold", sample: "Clarity Through Hierarchy" },
    { label: "Heading", className: "text-xl sm:text-2xl font-semibold", sample: "Section Structure" },
    { label: "Body", className: "text-sm sm:text-base", sample: "Readable copy for product workflows and docs." },
    { label: "Label", className: "text-xs uppercase tracking-[0.2em] font-medium", sample: "Micro Metadata" },
]

export function DesignSystemTemplate({ screen, variant }: DesignSystemTemplateProps) {
    const isDark = variant === "dark"
    const spec = specByVariant[variant]

    return (
        <section
            className={cn(
                "rounded-[2rem] p-4 sm:p-6",
                isDark ? "bg-[#0a1010] text-white" : "bg-[#f6f7f1] text-black"
            )}
        >
            <header
                className={cn(
                    "mb-5 rounded-2xl p-4",
                    isDark ? "bg-white/5" : "bg-white"
                )}
            >
                <p className={cn("text-xs uppercase tracking-[0.22em]", isDark ? "text-[#d0bcff]/80" : "text-[#6d3bd7]/80")}>
                    Stitch Screen {screen.id}
                </p>
                <h2 className="mt-2 font-(family-name:--font-newsreader) text-2xl font-semibold">{spec.title}</h2>
                <p className={cn("mt-1 text-sm", isDark ? "text-white/70" : "text-black/65")}>{screen.description}</p>
            </header>

            <div className={cn("grid gap-4 lg:grid-cols-[1.15fr_0.85fr]", isDark && "dark")}>
                <article className={cn("rounded-2xl p-4", isDark ? "bg-black/25" : "bg-white")}>
                    <p className="text-sm font-semibold">Color Tokens</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {spec.colors.map((token) => (
                            <div
                                key={token.token}
                                className={cn(
                                    "rounded-xl px-3 py-2",
                                    isDark ? "bg-white/5" : "bg-black/3"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="size-6 rounded-md border border-black/10" style={{ backgroundColor: token.value }} />
                                    <div>
                                        <p className="text-xs font-semibold">{token.token}</p>
                                        <p className={cn("text-xs", isDark ? "text-white/65" : "text-black/60")}>{token.usage}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </article>

                <article className={cn("rounded-2xl p-4", isDark ? "bg-black/25" : "bg-white")}>
                    <p className="text-sm font-semibold">System Profile</p>
                    <div className={cn("mt-2 text-xs", isDark ? "text-white/70" : "text-black/65")}>
                        <p>Body: {spec.bodyFont}</p>
                        <p>Headline: {spec.headlineFont}</p>
                        <p>Roundness: {spec.roundness}</p>
                    </div>

                    <p className="mt-4 text-sm font-semibold">Component Preview</p>
                    <div className="mt-3 space-y-3">
                        <Input placeholder="Search token docs" />
                        <div className="flex flex-wrap gap-2">
                            <Button>
                                <PaintBucket className="size-4" />
                                Primary
                            </Button>
                            <Button variant="secondary">
                                <Layers className="size-4" />
                                Secondary
                            </Button>
                            <Button variant="outline">
                                <Bell className="size-4" />
                                Outline
                            </Button>
                        </div>
                    </div>

                    <ul className={cn("mt-4 space-y-1.5 text-xs", isDark ? "text-white/70" : "text-black/65")}>
                        {spec.guidance.map((rule) => (
                            <li key={rule}>- {rule}</li>
                        ))}
                    </ul>
                </article>
            </div>

            <article className={cn("mt-4 rounded-2xl p-4", isDark ? "bg-black/25" : "bg-white")}>
                <p className="mb-3 text-sm font-semibold">Typography Scale</p>
                <div className="space-y-2">
                    {typeScale.map((sample) => (
                        <div key={sample.label} className="rounded-xl border border-black/10 px-3 py-2 dark:border-white/20">
                            <p className={cn("text-xs opacity-70", isDark ? "text-white" : "text-black")}>{sample.label}</p>
                            <p className={cn(sample.className, sample.label !== "Body" && "font-(family-name:--font-newsreader)")}>{sample.sample}</p>
                        </div>
                    ))}
                </div>
            </article>
        </section>
    )
}
