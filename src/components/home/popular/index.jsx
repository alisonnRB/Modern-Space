import CardProduto from "@/components/card_produto";
import products from "@/script/produtos";

export default function Popular() {
    return (
        <section className="my-16 flex flex-col items-center px-6 lg:my-[10%]">
            <h2 className="mb-6 text-3xl font-medium lg:mb-12 lg:text-4xl">POPULARES</h2>

            <div className="grid w-full max-w-6xl grid-cols-1 justify-items-center gap-10 sm:grid-cols-3 sm:gap-[6%]">
                {products.produtos.slice(0, 3).map((item) => (
                    <div key={item.nome} className="flex w-full max-w-xs justify-center">
                        <CardProduto item={item} />
                    </div>
                ))}
            </div>
        </section>
    );
}
