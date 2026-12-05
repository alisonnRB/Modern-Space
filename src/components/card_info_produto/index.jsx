"use client";

import { useState } from "react";
import AddToCart from "@/components/ui/add_to_cart";
import { finalPrice, formatPrice } from "@/script/format";

export default function InfoProduct({ product }) {
    const [qtd, setQtd] = useState(1);

    return (
        <div className="mx-auto flex w-full max-w-md flex-col bg-white p-6 sm:p-10">
            <h1 className="text-xl font-bold text-main-dark">{product.nome}</h1>
            {product.desconto > 0 && <s className="mt-1 text-sm font-light text-dark">{formatPrice(product.price)}</s>}
            <p className="text-2xl font-bold text-dark">{formatPrice(finalPrice(product))}</p>

            {product.suma && (
                <p className="mt-4 border-l-4 border-main pl-3 text-sm font-medium leading-relaxed">{product.suma}</p>
            )}

            {product.cores?.length > 0 && (
                <ul aria-label="Cores disponíveis" className="mt-5 flex gap-3">
                    {product.cores.map((cor) => (
                        <li key={cor} className="size-7 rounded-full" style={{ backgroundColor: cor }} />
                    ))}
                </ul>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
                <div className="flex h-12 items-stretch border border-black">
                    <button type="button" aria-label="Diminuir quantidade" className="w-11 disabled:opacity-30" disabled={qtd <= 1} onClick={() => setQtd(qtd - 1)}>
                        &minus;
                    </button>
                    <span aria-live="polite" className="flex w-10 items-center justify-center border-x border-black">{qtd}</span>
                    <button type="button" aria-label="Aumentar quantidade" className="w-11" onClick={() => setQtd(qtd + 1)}>
                        +
                    </button>
                </div>

                <AddToCart
                    product={product}
                    quantity={qtd}
                    className="h-12 min-w-52 flex-1 bg-black px-3 text-sm font-semibold text-white hover:bg-dark"
                />
            </div>
        </div>
    );
}
