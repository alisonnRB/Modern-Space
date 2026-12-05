"use client";

import { useCart } from "@/script/cartContext";

export default function CartLink({ className }) {
    const { openCart } = useCart();

    return (
        <button type="button" className={`${className} font-sans!`} onClick={openCart}>
            Carrinho
        </button>
    );
}
