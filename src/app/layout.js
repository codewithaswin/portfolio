import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata = {
    title: "Aswin Krishna K | Python Developer",
    description: "Portfolio of Aswin Krishna K, a Python Developer specializing in Django and DRF.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} ${montserrat.variable}`}>
                <Navbar />
                <main className="min-h-screen pt-4">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
