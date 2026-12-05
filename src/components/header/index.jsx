"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

import profile from "@/assets/header/profile.svg";
import cart from "@/assets/header/cart.svg";
import searchIcon from "@/assets/header/search.svg";
import Search from "./search";
import { useCart } from "@/script/cartContext";

const subscribeScroll = (listener) => {
    window.addEventListener("scroll", listener, { passive: true });
    return () => window.removeEventListener("scroll", listener);
};

const links = [
    { href: "/", label: "HOME" },
    { href: "/store/produtos", label: "LOJA" },
    { href: "#contato", label: "CONTATO" },
];

const iconButton = "relative flex size-9 items-center justify-center sm:size-11";

export default function Header() {
    const [searching, setSearching] = useState(false);
    const { count, openCart } = useCart();
    const pathname = usePathname();
    const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 24, () => false);

    // Transparente só sobre as capas com foto; nas outras telas o texto branco sumiria.
    const hasCover = pathname === "/" || pathname === "/store/produtos";
    const solid = !hasCover || scrolled || searching;

    return (
        <header className={`fixed inset-x-0 top-0 z-20 transition-colors ${solid ? "bg-dark" : "bg-gradient-to-b from-dark/60 to-transparent hover:bg-dark"}`}>
            <div className="flex items-center justify-between px-3 py-2 sm:px-7">
                <nav aria-label="Principal" className="flex gap-1 text-white sm:gap-6">
                    {links.map(({ href, label }) => (
                        <Link key={label} href={href} className="px-1.5 py-3 text-xs sm:px-2 sm:text-sm">
                            {label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center sm:gap-2">
                    <button type="button" aria-label="Buscar" aria-expanded={searching} className={iconButton} onClick={() => setSearching(!searching)}>
                        <Image src={searchIcon} alt="" className="size-5 object-contain sm:size-6" />
                    </button>

                    <Link href="/" aria-label="Perfil" className={iconButton}>
                        <Image src={profile} alt="" className="size-5 object-contain sm:size-6" />
                    </Link>

                    <button type="button" aria-label={`Abrir carrinho (${count} itens)`} className={iconButton} onClick={openCart}>
                        <Image src={cart} alt="" className="size-5 object-contain sm:size-6" />
                        {count > 0 && (
                            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-bg px-1 text-[0.65rem] text-black">
                                {count}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {searching && <Search onClose={() => setSearching(false)} />}
        </header>
    );
}
