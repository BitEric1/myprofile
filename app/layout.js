import { Fira_Code } from "next/font/google";
import "./globals.css";

const firaCode = Fira_Code({
    variable: "--font-fira-code",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export const metadata = {
    title: "Portfolio",
    description: "A personal portfolio website built with Next.js",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${firaCode.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
