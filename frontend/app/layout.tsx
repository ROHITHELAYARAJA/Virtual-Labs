import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/global/theme-provider";
import { AuthProvider } from "@/context/auth-context";
import { StudentOnboardingModal } from "@/components/auth/student-onboarding-modal";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
};

export const metadata: Metadata = {
  title: "Department Virtual Labs | AI & DS — VSB Engineering College",
  description: "Official interactive virtual laboratory platform for the Department of Artificial Intelligence & Data Science, VSB Engineering College. Master DSA, MLDL, DBMS, and CEN with simulation-based experiments.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/virtual-labs-tab-logo.png?v=2", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/virtual-labs-tab-logo.png?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="overflow-x-hidden"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
        <link rel="preconnect" href="https://supabase.co" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://supabase.co" />
      </head>
      <body className="font-sans min-h-screen bg-background text-foreground overflow-x-hidden antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={true}
          disableTransitionOnChange
        >
          <AuthProvider>
            <div className="min-h-screen flex flex-col relative">
              <div className="flex-1">
                {children}
              </div>
              {/* Mandatory Google Sign-In Student Profile Onboarding Modal */}
              <StudentOnboardingModal />
            </div>
            <Toaster />
            <Analytics />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
