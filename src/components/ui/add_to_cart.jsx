"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/script/cartContext";

export default function AddToCart({ product, quantity = 1, className = "" }) {
    const { addItemToCart } = useCart();
    const [added, setAdded] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const handleClick = () => {
        addItemToCart(product, quantity);
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1200);
    };

    return (
        <button type="button" className={`min-h-11 transition-colors ${className}`} onClick={handleClick}>
            <span aria-live="polite">{added ? "ADICIONADO ✓" : "ADICIONAR AO CARRINHO"}</span>
        </button>
    );
}
