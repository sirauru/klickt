import "./globals.css";

export const metadata = {
    title: "Klickt",
    description: "Klickt is a link page builder for portfolios.",
};

function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}

export default RootLayout;