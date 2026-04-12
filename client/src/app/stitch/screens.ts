export const STITCH_PROJECT_ID = "16247713471817173120"

export type StitchScreenKind = "landing" | "app-interface" | "design-system" | "image"
export type StitchVariant = "light" | "dark"

export interface StitchScreenDefinition {
    id: string
    slug: string
    title: string
    kind: StitchScreenKind
    variant?: StitchVariant
    description: string
    sourceScreen?: string
    htmlUrl?: string
    screenshotUrl?: string
    hidden?: boolean
}

export const STITCH_SCREENS: StitchScreenDefinition[] = [
    {
        id: "3706341508773414512",
        slug: "3706341508773414512",
        title: "Draft Image Screen 01",
        kind: "image",
        description: "Hidden draft screen mapped from Stitch so every listed ID has a routable implementation.",
        sourceScreen: "projects/16247713471817173120/screens/3706341508773414512",
        hidden: true,
    },
    {
        id: "3706341508773415794",
        slug: "3706341508773415794",
        title: "Draft Image Screen 02",
        kind: "image",
        description: "Hidden draft screen mapped from Stitch so every listed ID has a routable implementation.",
        sourceScreen: "projects/16247713471817173120/screens/3706341508773415794",
        hidden: true,
    },
    {
        id: "3706341508773413230",
        slug: "3706341508773413230",
        title: "Draft Image Screen 03",
        kind: "image",
        description: "Hidden draft screen mapped from Stitch so every listed ID has a routable implementation.",
        sourceScreen: "projects/16247713471817173120/screens/3706341508773413230",
        hidden: true,
    },
    {
        id: "3706341508773412980",
        slug: "3706341508773412980",
        title: "Draft Image Screen 04",
        kind: "image",
        description: "Hidden draft screen mapped from Stitch so every listed ID has a routable implementation.",
        sourceScreen: "projects/16247713471817173120/screens/3706341508773412980",
        hidden: true,
    },
    {
        id: "3706341508773414262",
        slug: "3706341508773414262",
        title: "Draft Image Screen 05",
        kind: "image",
        description: "Hidden draft screen mapped from Stitch so every listed ID has a routable implementation.",
        sourceScreen: "projects/16247713471817173120/screens/3706341508773414262",
        hidden: true,
    },
    {
        id: "e516bacfca744408a52b99aacdb95299",
        slug: "landing-page",
        title: "Landing Page",
        kind: "landing",
        description: "Legacy landing variant from Stitch, implemented with the same editorial design system.",
        sourceScreen: "projects/16247713471817173120/screens/e516bacfca744408a52b99aacdb95299",
        hidden: true,
    },
    {
        id: "eb041ec993ac4a33af8206f2325d8392",
        slug: "app-interface",
        title: "App Interface",
        kind: "app-interface",
        description: "Legacy interface variant from Stitch, wired to the live upload and chat runtime.",
        sourceScreen: "projects/16247713471817173120/screens/eb041ec993ac4a33af8206f2325d8392",
        hidden: true,
    },
    {
        id: "13386094671789188583",
        slug: "13386094671789188583",
        title: "Draft Image Screen 06",
        kind: "image",
        description: "Hidden draft screen mapped from Stitch so every listed ID has a routable implementation.",
        sourceScreen: "projects/16247713471817173120/screens/13386094671789188583",
        hidden: true,
    },
    {
        id: "03627a604ef94e469ee73d86ca72b12c",
        slug: "landing-page-light",
        title: "Landing Page (Light)",
        kind: "landing",
        variant: "light",
        description: "Light editorial landing screen with upload-first hero, toolkit cards, and conversion CTA.",
        sourceScreen: "projects/16247713471817173120/screens/03627a604ef94e469ee73d86ca72b12c",
        htmlUrl:
            "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2JlYjczZWM0ZmQyNDQ2OTE4YmYyYWZjODcxMzg1YTg1EgsSBxCrsvyT_wYYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI0NzcxMzQ3MTgxNzE3MzEyMA&filename=&opi=89354086",
        screenshotUrl:
            "https://lh3.googleusercontent.com/aida/ADBb0ujTmn1X1DjcZKm_yssmei7TMFCCyZ1U0NRoi5UXTql4Y_MnjaokM9E76mZrxdCM3Tm-20NflbBlMb4bwNW9HDRWwLpgBE2GOlNZblR57xNusLHMTJhKa-hz86_FARWde8Rb99gxOMKw9n_IR1P6IMXU06UvZp4fs__3HCHc8d3tcCoYLU8sEUwqX_Tt3F-CtJ10cIgtoal1ibNfeuxs4JXy60ycNSzI6z_sajYZHsBOqxR5zUfZetOs_NQ",
    },
    {
        id: "a27fb1687c584b82a643472fd25e7001",
        slug: "app-interface-light",
        title: "App Interface (Light)",
        kind: "app-interface",
        variant: "light",
        description: "Hidden light interface variant that maps to the same production upload + chat workflow.",
        sourceScreen: "projects/16247713471817173120/screens/a27fb1687c584b82a643472fd25e7001",
        hidden: true,
    },
    {
        id: "e4a471c4f3414d4e99e880692dc5259d",
        slug: "landing-page-dark",
        title: "Landing Page (Dark)",
        kind: "landing",
        variant: "dark",
        description: "Dark editorial landing screen with deep amethyst surfaces and premium hierarchy.",
        sourceScreen: "projects/16247713471817173120/screens/e4a471c4f3414d4e99e880692dc5259d",
        htmlUrl:
            "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2Q1ZDZkYzZmMGU2NTRjYjhiNzAzNDc2MDRjMTc2NmUyEgsSBxCrsvyT_wYYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI0NzcxMzQ3MTgxNzE3MzEyMA&filename=&opi=89354086",
        screenshotUrl:
            "https://lh3.googleusercontent.com/aida/ADBb0ug0ry6EsE8Omg91BzNbDhmV-ng_UQzqbQbGZUVFYFf4ho2XvhqbVzzPbw4hz8TYXRcR51RVWHPtLFZRre1ixEJlIHBxnlDO9HHiZnvWjuK9kH_qw-1_Ympxvd-1IwwdNMmCFThF-nFu3vf5sVfq0UHu3hlggTA1sBCbTOe5UU4rQYEs6txZpf-g5lC2ML_vHFCn2rReym5LGVP4kG-PTZYeAEK_SSNxjFzENLlntqhVX83gQg8JVEgCsps",
    },
    {
        id: "233134d774e44f55afaae525f85f05f6",
        slug: "app-interface-dark",
        title: "App Interface (Dark)",
        kind: "app-interface",
        variant: "dark",
        description: "Dark workspace screen with Premium Intelligence shell and grounded assistant experience.",
        sourceScreen: "projects/16247713471817173120/screens/233134d774e44f55afaae525f85f05f6",
        htmlUrl:
            "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2Y1MTZiMDhhYzkwYTQ5NmNiY2U2NjI1ZjkzMTNmMWI0EgsSBxCrsvyT_wYYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI0NzcxMzQ3MTgxNzE3MzEyMA&filename=&opi=89354086",
        screenshotUrl:
            "https://lh3.googleusercontent.com/aida/ADBb0uhLYWjZ5N4x32CLaTA47DmwPgbZJbW69Hxx9t8eMujkDAcoCNeqnymUqYrneVDpoUgzNWywy6RzPjm20kq1xMaIzALxAk8VErXyo7yhEqcejAiGali00Ho9wLChKKPGvEUJoOWGB2Rsn6jfpnqSwLU_cgcE9W1iWdSQRGpuTFheW8656sfchhwEQAjaRAcpGO-MVY64eePB8W0Al1-8TwrttzQPg0eD8UVKrQxXdcOX3izoCKy5-3sQAfHB",
    },
    {
        id: "asset-stub-assets-2a321be4365d44e799b35728db4dd968-1776017031536",
        slug: "design-system-1",
        title: "Aura Amethyst",
        kind: "design-system",
        variant: "dark",
        description: "Dark editorial design system defining amethyst color ramps, glass surfaces, and hierarchy rules.",
        hidden: true,
    },
    {
        id: "asset-stub-assets-d1cb19f0fc304dd1b82a78d2c2b1f8fc-1776017416604",
        slug: "design-system-2",
        title: "Aura Editorial",
        kind: "design-system",
        variant: "light",
        description: "Light editorial design system balancing Newsreader typography with Inter UI rhythm.",
        hidden: true,
    },
    {
        id: "9e9132805200469299c498b0d92a7d5e",
        slug: "app-interface-light-alt",
        title: "App Interface (Light)",
        kind: "app-interface",
        variant: "light",
        description: "Primary light workspace screen with Premium Intelligence framing and retrieval chat behavior.",
        sourceScreen: "projects/16247713471817173120/screens/9e9132805200469299c498b0d92a7d5e",
        htmlUrl:
            "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2I2YTVlOTM2YWFjNzQ2YjRiNGFmNWMwMDAzYzdhNmU5EgsSBxCrsvyT_wYYAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI0NzcxMzQ3MTgxNzE3MzEyMA&filename=&opi=89354086",
        screenshotUrl:
            "https://lh3.googleusercontent.com/aida/ADBb0uha6twtANYJtphLvyFEtIF9-mZdeioLI1dryuPAdqRmcs9rHGw89bnLR4i_ih-m37tn4oeTyQ2kjRbzlrTQMaonPi2kBn08KWo5q67qW4f-evBUVdBzQsgGwgKutb5vbOJMIP_tpE0reUDO3lPjWdn9qkmegZ1UhAtpoNVh3vkTL1EJ6tW1oMjR4NERGP4IA1Tgn6cNoLQINjDkbg_veE6LMTdN3yRANN7BVB8LcyWAazY66nEyRTw41cGd",
    },
]

export function getStitchScreen(identifier: string): StitchScreenDefinition | undefined {
    return STITCH_SCREENS.find(
        (screen) => screen.slug === identifier || screen.id === identifier
    )
}

export function getVariant(screen: StitchScreenDefinition): StitchVariant {
    return screen.variant ?? "light"
}
