
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import { ClerkProvider } from '@clerk/nextjs';
import { dark } from "@clerk/themes";
import {Toaster} from "sonner"



const inter = Inter({subsets: ["latin"]});

export const metadata: Metadata = {
  title: "SENSAI - AI Career Coach ",
  description: "SENSAI is an AI-powered career guidance platform designed to help users plan and grow their professional careers. The system allows users to create a profile by adding their skills, education, and experience, and then provides personalized job insights based on current market trends. SENSAI also generates professional resumes and offers interview and quiz preparation to help users improve their job readiness. The platform is simple, secure, and user-friendly, making career planning easier and smarter for students and professionals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    
    
    <ClerkProvider appearance={{
            baseTheme: dark,
          }}
    >
      
    
    <html lang="en" suppressHydrationWarning>
      <body
        className={` ${inter.className}`}
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* header */}
            <Header/>
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />
            {/* footer */}
            <footer className="bg-muted/50 py-12">
              <div className="container text-center mx-auto px-4 text-gray-200">
                Made With ❤️ by Bazal Sarfraz
              </div>
            </footer>
            
          </ThemeProvider>
      </body>
    </html>
    </ClerkProvider>
  );
}
