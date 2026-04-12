import { ImageIcon, Layers2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { StitchScreenDefinition } from "@/app/stitch/screens"

interface ImageScreenTemplateProps {
    screen: StitchScreenDefinition
}

const tones = [
    "from-amber-200/55 via-orange-300/20 to-red-300/50",
    "from-emerald-200/55 via-teal-300/20 to-cyan-300/50",
    "from-sky-200/55 via-blue-300/20 to-indigo-300/50",
    "from-lime-200/55 via-yellow-300/20 to-orange-300/50",
    "from-rose-200/55 via-pink-300/20 to-fuchsia-300/50",
]

function pickTone(id: string) {
    const hash = id
        .split("")
        .reduce((sum, char) => sum + char.charCodeAt(0), 0)
    return tones[hash % tones.length]
}

export function ImageScreenTemplate({ screen }: ImageScreenTemplateProps) {
    const tone = pickTone(screen.id)

    return (
        <section className="rounded-[2rem] border border-black/10 bg-[#f6f7f2] p-4 sm:p-6">
            <header className="mb-4 rounded-2xl border border-black/10 bg-white px-4 py-3">
                <p className="text-xs uppercase tracking-[0.22em] text-black/60">Stitch Image Placeholder</p>
                <h2 className="mt-1 text-2xl font-semibold text-black">{screen.title}</h2>
                <p className="mt-1 text-sm text-black/65">
                    This route preserves the exact Stitch screen ID and slot while the image export is unavailable in this environment.
                </p>
            </header>

            <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
                <article className={cn("relative min-h-85 overflow-hidden rounded-2xl border border-black/10 bg-linear-to-br", tone)}>
                    <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-black">
                        <ImageIcon className="size-3.5" />
                        Screen ID: {screen.id}
                    </div>

                    <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-3">
                        <div className="h-24 rounded-xl border border-black/10 bg-white/70" />
                        <div className="h-24 rounded-xl border border-black/10 bg-white/60" />
                        <div className="col-span-2 h-20 rounded-xl border border-black/10 bg-white/75" />
                    </div>
                </article>

                <article className="rounded-2xl border border-black/10 bg-white p-4">
                    <p className="flex items-center gap-2 text-sm font-semibold text-black">
                        <Layers2 className="size-4" />
                        Reconstruction Notes
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-black/70">
                        <li>1. Route keyed to exact Stitch screen ID.</li>
                        <li>2. Visual slot included for future exported image/code insertion.</li>
                        <li>3. Layout follows same responsive spacing system as other screens.</li>
                    </ul>
                </article>
            </div>
        </section>
    )
}
