"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import CardCart from "./card_cart";
import { useCart } from "@/script/cartContext";
import { formatPrice } from "@/script/format";

export default function Cart() {
    const { isOpen } = useCart();
    return isOpen ? <Drawer /> : null;
}

function Drawer() {
    const { cart, total, closeCart } = useCart();
    const [notice, setNotice] = useState(false);
    const dialog = useRef(null);

    // <dialog> modal já cuida de foco, tecla Esc e bloqueio do fundo.
    useEffect(() => {
        const element = dialog.current;
        element.showModal();
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.documentElement.style.overflow = "";
            element.close();
        };
    }, []);

    return (
        <dialog
            ref={dialog}
            aria-labelledby="cart-title"
            onCancel={(e) => {
                e.preventDefault();
                closeCart();
            }}
            onClick={(e) => e.target === e.currentTarget && closeCart()}
            className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-bg p-0 text-dark backdrop:bg-black/25"
        >
            <div className="flex h-full flex-col">
                <div className="flex items-center justify-between px-5 py-3">
                    <h2 id="cart-title" className="text-xl font-bold">CARRINHO</h2>
                    <button type="button" aria-label="Fechar carrinho" className="-mr-3 size-11 text-xl font-bold" onClick={closeCart}>
                        X
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                        <p className="text-main-dark">Seu carrinho está vazio.</p>
                        <Link href="/store/produtos" onClick={closeCart} className="border border-dark px-5 py-3 text-sm">
                            VER PRODUTOS
                        </Link>
                    </div>
                ) : (
                    <ul className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-2 sm:px-6">
                        {cart.map((item) => (
                            <CardCart key={item.nome} item={item} />
                        ))}
                    </ul>
                )}

                <div className="bg-white p-5">
                    <p className="flex justify-between border-b-4 border-main pb-3 font-medium">
                        <span>TOTAL</span>
                        <span>{formatPrice(total)}</span>
                    </p>

                    <div className="mt-4 flex flex-col gap-3">
                        <button type="button" className="bg-black px-3 py-3 text-white disabled:opacity-40" disabled={cart.length === 0} onClick={() => setNotice(true)}>
                            COMPRAR
                        </button>
                        <button type="button" className="bg-motion px-3 py-3" onClick={closeCart}>
                            CONTINUAR COMPRANDO
                        </button>
                    </div>

                    {notice && <p role="status" className="mt-3 text-center text-sm text-main-dark">Esta é uma loja demonstrativa: nenhuma compra é feita.</p>}
                </div>
            </div>
        </dialog>
    );
}
