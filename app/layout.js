import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import "./utils/fontawesome";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";

config.autoAddCss = false;

const displayFont = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  variable: "--font-display",
  weight: "200 800",
  style: "normal",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070c",
};

export const metadata = {
  title: "HS Web Solutions — Web Engineering & Digital Systems",
  description: "Custom web development, Next.js applications, e-commerce platforms, and performance marketing built for growing businesses.",
  metadataBase: new URL("https://hswebsolution.onrender.com"),
  icons: {
    icon: "/H.ico",
    shortcut: "/H.ico",
    apple: "/H.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "HS Web Solutions — Web Engineering & Digital Systems",
    description: "Custom web development, Next.js applications, e-commerce platforms, and performance marketing built for growing businesses.",
    url: "https://hswebsolution.onrender.com",
    siteName: "HS Web Solutions",
    images: [
      {
        url: "https://hswebsolution.onrender.com/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('lightMode');
    var isLight = saved === null ? true : saved === 'true';
    document.documentElement.classList.toggle('light-mode', isLight);
    document.documentElement.classList.toggle('dark-mode', !isLight);
  } catch (e) {
    document.documentElement.classList.add('light-mode');
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light-mode" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${displayFont.variable} ${geistSans.variable} ${geistMono.variable}`}
        suppressHydrationWarning
      >
        <SmoothScroll>
          <ScrollProgress />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
