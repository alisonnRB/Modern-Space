import Link from "next/link";
import CardProduto from "@/components/card_produto";
import produtos from "@/script/produtos";

export default function Produtos({ search, type }) {
    const term = search.toLowerCase();
    const list = produtos.produtos.filter(
        (item) => item.nome.toLowerCase().includes(term) && (type === "all" || item.categoria === type)
    );

    return (
        <section className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-8">
            {list.length === 0 ? (
                <div className="flex flex-col items-center gap-4 py-16 text-center">
                    <p className="text-lg text-dark">Nenhum produto encontrado.</p>
                    <Link href="/store/produtos" scroll={false} className="border border-dark px-5 py-3 text-sm">
                        VER TODOS OS PRODUTOS
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:grid-cols-4">
                    {list.map((item) => (
                        <CardProduto key={item.nome} item={item} />
                    ))}
                </div>
            )}
        </section>
    );
}
