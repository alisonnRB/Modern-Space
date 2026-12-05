"use client";

import { createContext, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { findProduct } from "@/script/produtos";
import { finalPrice } from "@/script/format";

// No localStorage ficam só nome e quantidade: preço e imagem vêm sempre do
// catálogo, então um carrinho salvo não fica desatualizado após um novo build.
const KEY = "cart";
const listeners = new Set();
let memory = "[]";

const read = () => {
    try {
        return localStorage.getItem(KEY) ?? "[]";
    } catch {
        return memory;
    }
};

const parse = (raw) => {
    try {
        const data = JSON.parse(raw);
        return Array.isArray(data)
            ? data.filter((i) => findProduct(i?.nome) && Number.isInteger(i.quantity) && i.quantity > 0)
            : [];
    } catch {
        return [];
    }
};

const update = (change) => {
    memory = JSON.stringify(change(parse(read())).map(({ nome, quantity }) => ({ nome, quantity })));
    try {
        localStorage.setItem(KEY, memory);
    } catch {
        // Armazenamento indisponível: o carrinho dura só enquanto a aba estiver aberta.
    }
    listeners.forEach((listener) => listener());
};

const subscribe = (listener) => {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", listener);
    };
};

const addItemToCart = ({ nome }, amount = 1) =>
    update((items) =>
        items.some((i) => i.nome === nome)
            ? items.map((i) => (i.nome === nome ? { ...i, quantity: i.quantity + amount } : i))
            : [...items, { nome, quantity: amount }]
    );

const removeItemFromCart = ({ nome }) =>
    update((items) =>
        items
            .map((i) => (i.nome === nome ? { ...i, quantity: i.quantity - 1 } : i))
            .filter((i) => i.quantity > 0)
    );

const removeItemAllFromCart = ({ nome }) => update((items) => items.filter((i) => i.nome !== nome));

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const raw = useSyncExternalStore(subscribe, read, () => "[]");
    const [isOpen, setOpen] = useState(false);

    const cart = useMemo(
        () => parse(raw).map(({ nome, quantity }) => ({ ...findProduct(nome), quantity })),
        [raw]
    );
    const total = cart.reduce((sum, item) => sum + finalPrice(item) * item.quantity, 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                cart,
                total,
                count,
                isOpen,
                openCart: () => setOpen(true),
                closeCart: () => setOpen(false),
                addItemToCart,
                removeItemFromCart,
                removeItemAllFromCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
