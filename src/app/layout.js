import { Inter, Karla } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Cart from "@/components/cart";
import { CartProvider } from "@/script/cartContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const karla = Karla({ subsets: ["latin"], variable: "--font-karla-src" });

export const metadata = {
    title: {
        default: "Atelier | Modern Space",
        template: "%s | Atelier",
    },
    description: "Móveis planejados e modulados com design moderno. Loja demonstrativa.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="pt-BR" className={`${inter.variable} ${karla.variable}`} data-scroll-behavior="smooth">
            <body className="flex min-h-dvh flex-col font-sans antialiased">
                <CartProvider>
                    <Header />
                    <div className="flex-1">{children}</div>
                    <Footer />
                    <Cart />
                </CartProvider>
            </body>
        </html>
    );
}
