import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import Script from "next/script";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/react";
import NavBar from "@/components/ui/nav-bar";
import Footer from "@/components/ui/footer";
import { ThemeProvider } from "@/components/theme-provider";
import JsonLd from "@/components/seo/json-ld";
import { organizationSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
     subsets: ["latin"],
     variable: "--font-sans",
     display: "swap",
});

const fraunces = Fraunces({
     subsets: ["latin"],
     variable: "--font-display",
     display: "swap",
});

export const metadata: Metadata = {
     title: {
          default: `${SITE.name} — ${SITE.tagline}`,
          template: `%s | ${SITE.name}`,
     },
     description: SITE.description,
     applicationName: SITE.name,
     referrer: "origin-when-cross-origin",
     metadataBase: new URL(SITE.url),
     // "./" resolves to each page's own URL, so every page is self-canonical.
     alternates: {
          canonical: "./",
          types: { "application/rss+xml": "/blog/feed.xml" },
     },
     keywords: [
          "financial planning",
          "life insurance",
          "mortgage protection",
          "retirement planning",
          "infinite banking",
          "final expense",
          "licensed financial professional",
          "IUL",
          "Bildove Financial",
     ],
     openGraph: {
          title: `${SITE.name} — ${SITE.tagline}`,
          description:
               "Tailored financial protection, retirement and legacy planning for families nationwide.",
          type: "website",
          siteName: SITE.name,
          url: SITE.url,
     },
     twitter: { card: "summary_large_image" },
};

export default function RootLayout({
     children,
}: {
     children: React.ReactNode;
}) {
     return (
          <html
               lang="en"
               suppressHydrationWarning
               className={`${inter.variable} ${fraunces.variable}`}
          >
               <body className="min-h-screen bg-background font-sans text-foreground">
                    <JsonLd data={organizationSchema()} />
                    <ThemeProvider
                         attribute="class"
                         defaultTheme="light"
                         enableSystem
                         disableTransitionOnChange
                    >
                         <div className="relative flex min-h-screen flex-col">
                              <NavBar />
                              <main className="flex-1">{children}</main>
                              <Footer />
                         </div>
                         <Toaster
                              position="top-right"
                              richColors
                              closeButton
                              theme="system"
                         />
                    </ThemeProvider>
                    <Analytics />
                    <Script id="facebook-pixel" strategy="afterInteractive">
                         {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '528408153212828');
            fbq('track', 'PageView');
          `}
                    </Script>
                    <noscript>
                         {/* eslint-disable-next-line @next/next/no-img-element */}
                         <img
                              height="1"
                              width="1"
                              className="hidden"
                              alt=""
                              src="https://www.facebook.com/tr?id=528408153212828&ev=PageView&noscript=1"
                         />
                    </noscript>
               </body>
          </html>
     );
}
