/**
 * @file apps/frontend/components/ui/theme-provider.tsx
 * @description
 * ThemeProvider for handling light/dark themes using a data attribute or class.
 *
 * For now:
 * - Uses a simple wrapper that passes through children.
 * - Prepared for integration with `next-themes` if desired.
 */

'use client';

import * as React from 'react';

interface ThemeProviderProps {
    attribute?: 'class' | 'data-theme';
    defaultTheme?: 'light' | 'dark' | 'system';
    enableSystem?: boolean;
    disableTransitionOnChange?: boolean;
    children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
    children,
}) => {
    // Minimal implementation: rely on Tailwind's dark class on <html>.
    // Extend with next-themes if dynamic switching is required.
    return <>{children}</>;
};