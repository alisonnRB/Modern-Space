import Image from "next/image";
import Link from "next/link";

import Cozinha from "@/assets/home/categoriaCozinha.png";
import Escritorio from "@/assets/home/categoriaEscritorio.png";
import Quarto from "@/assets/home/categoriaQuarto.png";
import Sala from "@/assets/home/categoriaSala.png";

const categories = [
    { type: "quarto", label: "QUARTO", image: Quarto },
    { type: "cozinha", label: "COZINHA", image: Cozinha },
    { type: "escritorio", label: "ESCRITÓRIO", image: Escritorio },
    { type: "sala", label: "SALA DE ESTAR", image: Sala },
];

export default function Categorias() {
    return (
        <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-[6%] lg:mt-[10%]">
            <h2 className="px-1 pb-1 text-3xl font-medium text-dark lg:text-4xl">CATEGORIAS</h2>

            <nav aria-label="Categorias" className="grid grid-cols-2 gap-y-1 md:grid-cols-4">
                {categories.map(({ type, label, image }) => (
                    <Link key={type} href={`/store/produtos?type=${type}`} className="group relative block aspect-[3/4] md:aspect-[328/783]">
                        <Image
                            src={image}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 25vw, 50vw"
                            className="object-cover transition-[filter] duration-300 group-hover:brightness-125"
                        />
                        <span className="absolute bottom-[6%] left-[9%] rotate-180 text-sm font-bold text-white [writing-mode:vertical-rl] lg:text-base">
                            {label}
                        </span>
                    </Link>
                ))}
            </nav>
        </section>
    );
}
