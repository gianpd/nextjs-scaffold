/**
 * @file apps/frontend/app/layout.tsx
 * @description
 * Root layout for the GhostSmith frontend (Next.js App Router).
 *
 * Responsibilities:
 * - Provide global HTML structure and metadata.
 * - Wrap the app with:
 *   - ClerkProvider for authentication.
 *   - ThemeProvider for dark/light mode.
 * - Render a global, premium top navigation bar.
 * - Load Tailwind base styles.
 *
 * Notes:
 * - Layout is a Server Component; uses only server-safe Clerk components.
 */

import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
  SignOutButton,
} from '@clerk/nextjs';

import './globals.css';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'NextJs-Starter',
  description:
    'turns chaotic, repetitive, starter into a clean starting point',
  icons: {
    icon: '/favicon.ico',
  },
};

// Top navigation (server-safe: only uses Clerk components, no hooks)
function GlobalNav() {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-slate-900/80 bg-slate-950/90 px-6 backdrop-blur">
      {/* Brand */}
      <div className="flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-tr from-emerald-400 to-cyan-500 shadow-lg shadow-emerald-500/30">
            <span className="text-[9px] font-semibold text-slate-950">
              NST
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-slate-50">
              Starter
            </span>
            <span className="text-[8px] uppercase tracking-[0.18em] text-emerald-400/80">
              Strategic Intelligence Starter
            </span>
          </div>
        </Link>
      </div>

      {/* Right side: nav + auth */}
      <nav className="flex items-center gap-3 text-[10px] text-slate-300">
        {/* Section anchors for the landing page (no-op on other pages) */}
        <Link
          href="/#features"
          className="hidden md:inline-flex hover:text-emerald-400"
        >
          Features
        </Link>
        <Link
          href="/#pricing"
          className="hidden md:inline-flex hover:text-emerald-400"
        >
          Pricing
        </Link>

        {/* Signed-out: Sign in / Sign up */}
        <SignedOut>
          <SignInButton mode="modal">
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 px-3 text-[10px]"
            >
              Sign in
            </Button>
          </SignInButton>
        </SignedOut>

        {/* Signed-in: Dashboard + avatar + Sign out */}
        <SignedIn>
          <Link href="/dashboard">
            <Button
              size="sm"
              className="hidden sm:inline-flex px-3 text-[10px]"
            >
              Dashboard
            </Button>
          </Link>
          <UserButton
            afterSignOutUrl="/"
            appearance={{
              elements: {
                avatarBox: 'h-6 w-6',
              },
            }}
          />
          <SignOutButton redirectUrl="/">
            <Button
              variant="outline"
              size="sm"
              className="px-2 text-[9px] text-slate-300"
            >
              Sign out
            </Button>
          </SignOutButton>
        </SignedIn>
      </nav>
    </header>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className="min-h-screen bg-background text-foreground antialiased">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <GlobalNav />
            <main className="min-h-[calc(100vh-3.5rem)]">
              {children}
            </main>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}