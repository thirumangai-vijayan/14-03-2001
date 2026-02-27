import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "./(Components)/Footer";
import { Header } from "./(Components)/Header";
import { Poppins } from 'next/font/google'
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'], 
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Thiru mangai | Assistant Professor | Portfolio',
  description: 'User Dashboard',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning style={{scrollBehavior:'smooth'}}>
      <body
        className={`${poppins.className} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
            <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen gap-16 sm:p-10 font-[family-name:var(--font-geist-sans)]">
                <Header />
                <main className="flex flex-col gap-[32px] row-start-2 items-center">
                  {children}
                </main>
            </div>
            <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
