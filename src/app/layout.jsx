import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/getSiteUrl";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

const instrumentSerif = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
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
            className={`${inter.variable} ${instrumentSerif.variable}`}
        >
            <body>{children}</body>
        </html>
    );
}

export default RootLayout;