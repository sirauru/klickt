import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/getSiteUrl";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

const headingFont = Plus_Jakarta_Sans({
    subsets: ["latin"],
    weight: ["700", "800"],
    variable: "--font-serif",
    display: "swap",
});

export const metadata = {
    metadataBase: new URL(getSiteUrl()),
    title: "Klickt",
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    description: "Klickt turns your projects, videos, socials, and files into one page with a single link.",
    openGraph: { siteName: "Klickt", type: "website" },
};

function RootLayout({ children }) {
    return (
        <html
            lang="en"
            data-scroll-behavior="smooth"
            className={`${inter.variable} ${headingFont.variable}`}
        >
            <body>{children}</body>
        </html>
    );
}

export default RootLayout;