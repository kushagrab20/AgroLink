import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase';
import AuthProvider from '@/components/auth/auth-provider';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/context/language-context';
import { AuthModalProvider } from '@/context/auth-modal-context';
import AuthDialog from '@/components/auth/auth-dialog';

export const metadata: Metadata = {
  title: 'AgroLink: The Pop-Up Farmverse',
  description: 'The world’s most visually immersive farmer ecosystem website.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn(
        "font-body antialiased text-foreground",
        "bg-background"
        )}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <FirebaseClientProvider>
                <AuthProvider>
                  <AuthModalProvider>
                    {children}
                    <AuthDialog />
                  </AuthModalProvider>
                </AuthProvider>
            </FirebaseClientProvider>
          </LanguageProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
