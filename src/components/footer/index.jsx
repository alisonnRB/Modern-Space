import Link from "next/link";
import Image from "next/image";

import Facebook from "@/assets/footer/facebook.svg";
import Instagram from "@/assets/footer/instagram.svg";
import Linkedin from "@/assets/footer/linkedin.svg";
import CartLink from "./cart_link";

const social = [
    { href: "https://www.facebook.com", label: "Facebook", icon: Facebook },
    { href: "https://www.instagram.com", label: "Instagram", icon: Instagram },
    { href: "https://www.linkedin.com", label: "LinkedIn", icon: Linkedin },
];

const categories = [
    { type: "quarto", label: "Quarto" },
    { type: "cozinha", label: "Cozinha" },
    { type: "escritorio", label: "Escritório" },
    { type: "sala", label: "Sala de estar" },
];

const linkClass = "py-1 text-sm text-bg hover:underline";

function Column({ title, children }) {
    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-sm font-extrabold text-bg sm:text-base">{title}</h2>
            <nav aria-label={title} className="flex flex-col items-start gap-1">{children}</nav>
        </div>
    );
}

export default function Footer() {
    return (
        <footer id="contato" className="w-full bg-dark px-6 py-10 sm:px-[5%] sm:py-14">
            <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:justify-between">
                <div className="flex flex-col gap-5 lg:w-[30%]">
                    <Link href="/" className="text-xl font-extrabold text-bg">
                        ATELIER
                    </Link>

                    <p className="max-w-prose text-sm font-light leading-relaxed text-bg">
                        Explore nossa linha de móveis planejados, projetados para trazer elegância e eficiência ao seu lar. Com design moderno e sob medida, nossas peças otimizam cada espaço, oferecendo funcionalidade e estilo incomparáveis. Personalize seu ambiente e viva o melhor do conforto e sofisticação!
                    </p>

                    <nav aria-label="Redes sociais" className="flex gap-4">
                        {social.map(({ href, label, icon }) => (
                            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="p-1">
                                <Image src={icon} alt="" className="size-7 object-contain" />
                            </a>
                        ))}
                    </nav>
                </div>

                <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:w-[55%]">
                    <Column title="PÁGINAS">
                        <Link href="/" className={linkClass}>Home</Link>
                        <Link href="/store/produtos" className={linkClass}>Loja</Link>
                        <Link href="/#sobre" className={linkClass}>Sobre</Link>
                        <Link href="#contato" className={linkClass}>Contatos</Link>
                    </Column>

                    <Column title="SUPORTE">
                        <CartLink className={linkClass} />
                        {/* Ainda não há telas de login e privacidade nesta demo. */}
                        <span className="py-1 text-sm text-bg/50">Login (em breve)</span>
                        <span className="py-1 text-sm text-bg/50">Privacidade (em breve)</span>
                    </Column>

                    <Column title="CATEGORIAS">
                        {categories.map(({ type, label }) => (
                            <Link key={type} href={`/store/produtos?type=${type}`} className={linkClass}>
                                {label}
                            </Link>
                        ))}
                    </Column>
                </div>
            </div>
        </footer>
    );
}
