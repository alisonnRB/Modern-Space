import Link from "next/link";

const options = [
    { type: "all", label: "Todos" },
    { type: "quarto", label: "Quarto" },
    { type: "cozinha", label: "Cozinha" },
    { type: "escritorio", label: "Escritório" },
    { type: "sala", label: "Sala de estar" },
];

const href = (search, type) => `/store/produtos?${new URLSearchParams({ Search: search, type })}`;

export default function Filter({ search, type }) {
    return (
        <section className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-8 lg:pt-16">
            <h2 className="text-2xl font-bold">PRODUTOS</h2>

            <nav aria-label="Filtrar por categoria" className="-mx-4 mt-3 flex gap-5 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                {options.map((option) => (
                    <Link
                        key={option.type}
                        href={href(search, option.type)}
                        scroll={false}
                        aria-current={type === option.type ? "page" : undefined}
                        className={`whitespace-nowrap border-b-2 py-2 font-bold ${type === option.type ? "border-dark text-dark" : "border-transparent text-main hover:text-dark"}`}
                    >
                        {option.label}
                    </Link>
                ))}
            </nav>

            {search && (
                <p className="mt-3 text-sm text-main-dark">
                    Resultados para “{search}” · <Link href={href("", type)} scroll={false} className="underline">limpar busca</Link>
                </p>
            )}
        </section>
    );
}
