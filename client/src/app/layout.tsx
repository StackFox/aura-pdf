import type { Metadata } from "next";
import Link from "next/link";
import { Geist_Mono, Inter, Newsreader } from "next/font/google";
import "./globals.css";
import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import ThemeToggle from "@/app/components/theme-toggle";
import WorkspaceNavbarActions from "@/app/components/workspace-navbar-actions";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aura PDF",
  description: "Upload PDFs, retrieve context, and chat with AI in a Stitch-integrated interface.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-dvh overflow-hidden">
      <body className={`${inter.variable} ${newsreader.variable} ${geistMono.variable} h-dvh overflow-hidden antialiased bg-[radial-gradient(circle_at_20%_20%,#ffffff_0%,#f8f1fe_50%,#f3ebf8_100%)] text-[#1d1a23] dark:bg-[radial-gradient(circle_at_25%_20%,#232a3a_0%,#141b2b_48%,#070e1d_100%)] dark:text-[#dce2f7]`}>
        <ClerkProvider>
          <header className="sticky top-0 z-50 border-b border-black/10 dark:border-white/10 bg-transparent">
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
              <nav className="flex items-center gap-2 sm:gap-3">
                <Link
                  href="/"
                  className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                >
                  Aura PDF
                </Link>
                <Link
                  href="/user/chat"
                  className="rounded-full border border-black/10 px-3 py-1.5 text-sm font-medium text-black/75 transition hover:border-black hover:text-black"
                >
                  Open Chat
                </Link>
              </nav>

              <div className="flex items-center gap-2">
                <WorkspaceNavbarActions />
                <ThemeToggle />
                <Show when="signed-out">
                  <SignInButton>
                    <button className="rounded-full border border-black/15 px-3 py-1.5 text-sm font-medium text-black transition hover:border-black hover:bg-black/5">
                      Sign In
                    </button>
                  </SignInButton>
                  <SignUpButton>
                    <button className="rounded-full bg-black px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-black/85">
                      Sign Up
                    </button>
                  </SignUpButton>
                </Show>
                <Show when="signed-in">
                  <UserButton />
                </Show>
              </div>
            </div>
          </header>
          <main className="h-[calc(100dvh-4rem)] min-h-0 overflow-hidden">{children}</main>
        </ClerkProvider>
      </body>
    </html>
  );
}