import Link from "next/link";
import { notFound } from "next/navigation";

import Pimage from "@/components/produto_image";
import InfoProduct from "@/components/card_info_produto";
import { findProduct } from "@/script/produtos";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    return { title: findProduct(decodeURIComponent(slug))?.nome ?? "Produto" };
}

export default async function ProductPage({ params }) {
    const { slug } = await params;
    const product = findProduct(decodeURIComponent(slug));

    if (!product) {
        notFound();
    }

    return (
        <main className="pt-16">
            <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-8">
                <Link href="/store/produtos" className="inline-block py-2 text-sm text-main-dark hover:text-dark">
                    &larr; Voltar à loja
                </Link>
            </div>

            <section className="relative isolate overflow-clip py-4 lg:py-16">
                <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[12%] -z-10 flex select-none justify-center whitespace-nowrap text-[32vw] font-extrabold leading-none text-motion lg:top-1/2 lg:-translate-y-1/2 lg:text-[min(35vw,35rem)]">
                    ATELIER
                </p>

                <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
                    <Pimage product={product} />
                    <InfoProduct key={product.nome} product={product} />
                </div>
            </section>

            {product.descricao && (
                <section className="mx-auto max-w-3xl px-6 py-12 lg:py-20">
                    <h2 className="mb-4 text-2xl font-medium text-dark">DESCRIÇÃO</h2>
                    <p className="border-l-4 border-main pl-4 leading-relaxed text-dark">{product.descricao}</p>
                </section>
            )}
        </main>
    );
}
