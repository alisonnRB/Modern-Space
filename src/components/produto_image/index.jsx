"use client";

import { useState } from "react";
import Image from "next/image";

export default function Pimage({ product }) {
    const [selected, setSelected] = useState(0);
    // Demo: o catálogo tem uma foto só por produto, repetida nas três miniaturas.
    const images = [product.src, product.src, product.src];

    return (
        <div className="flex min-w-0 flex-col-reverse items-center gap-4 sm:flex-row sm:gap-8">
            <div className="flex justify-center gap-4 sm:flex-col sm:gap-8">
                {images.map((src, index) => (
                    <button
                        key={index}
                        type="button"
                        aria-label={`Ver imagem ${index + 1}`}
                        aria-pressed={selected === index}
                        onClick={() => setSelected(index)}
                        className={`relative size-16 transition-opacity lg:size-20 ${selected === index ? "opacity-100" : "opacity-30 hover:opacity-70"}`}
                    >
                        <Image src={src} alt="" fill sizes="80px" className="object-contain" />
                    </button>
                ))}
            </div>

            <div className="relative h-[45svh] min-h-72 w-full flex-1 lg:h-[34rem]">
                <Image
                    src={images[selected]}
                    alt={product.alt || product.nome}
                    fill
                    priority
                    quality={90}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-contain"
                />
            </div>
        </div>
    );
}
