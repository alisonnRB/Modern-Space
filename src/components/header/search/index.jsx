"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Search({ onClose }) {
    const [value, setValue] = useState("");
    const router = useRouter();

    const handleSubmit = (e) => {
        e.preventDefault();
        const type = new URLSearchParams(window.location.search).get("type") || "all";
        router.push(`/store/produtos?${new URLSearchParams({ Search: value.trim(), type })}`);
        onClose();
    };

    return (
        <form role="search" className="mx-auto flex max-w-xl gap-2 px-3 pb-3" onSubmit={handleSubmit} onKeyDown={(e) => e.key === "Escape" && onClose()}>
            <input
                type="search"
                aria-label="Buscar produtos"
                placeholder="Buscar produtos..."
                autoFocus
                className="min-w-0 flex-1 rounded-sm bg-white px-3 py-2 text-base text-dark"
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
            <button type="submit" className="rounded-sm bg-bg px-4 text-sm font-semibold text-dark">
                BUSCAR
            </button>
        </form>
    );
}
