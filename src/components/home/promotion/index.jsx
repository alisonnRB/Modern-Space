import Image from "next/image";
import Link from "next/link";

import cadeira from "@/assets/produtos/cadeira_promocional.png";
import AddToCart from "@/components/ui/add_to_cart";
import { finalPrice, formatPrice, productHref } from "@/script/format";
import { findProduct } from "@/script/produtos";

export default function Promotion() {
    const product = findProduct("CADEIRA DECORATIVA");

    return (
        <section className="mt-16 flex flex-col md:flex-row lg:mt-[10%]">
            <p className="bg-dark py-3 text-center text-2xl font-bold tracking-[0.3em] text-bg md:flex md:items-center md:justify-center md:px-3 md:py-5 md:tracking-normal md:[writing-mode:vertical-rl] md:[text-orientation:upright] lg:text-[clamp(1.5rem,3vw,4rem)]">
                PROMOÇÃO
            </p>

            <div className="flex flex-1 flex-col items-center gap-6 px-4 pt-6 md:flex-row md:justify-between md:gap-4 md:p-0 md:pl-[3%] md:pr-[5%]">
                <div className="order-2 flex w-full max-w-sm flex-col gap-4 text-center md:order-1 md:w-auto md:justify-between md:self-stretch md:text-left">
                    <h2 className="text-2xl font-bold text-dark lg:text-[clamp(1.5rem,2vw,3rem)]">
                        <Link href={productHref(product)}>CADEIRA <br className="hidden md:inline" /> DECORATIVA</Link>
                    </h2>

                    <div>
                        <s className="block text-xl font-bold text-main lg:text-[clamp(1.25rem,2vw,3rem)]">{formatPrice(product.price)}</s>
                        <p className="mb-2 text-4xl font-bold text-dark lg:text-[clamp(2.25rem,3.3vw,4.3rem)]">{formatPrice(finalPrice(product))}</p>
                        <AddToCart product={product} className="w-full border border-dark px-5 py-2 text-sm hover:bg-dark hover:text-bg" />
                    </div>
                </div>

                <Link href={productHref(product)} className="order-1 w-full max-w-sm md:order-2 md:w-2/5 md:max-w-xl lg:w-1/3">
                    <Image
                        src={cadeira}
                        alt="Cadeira decorativa com 20% de desconto"
                        quality={90}
                        sizes="(min-width: 768px) 40vw, 90vw"
                        className="h-auto w-full"
                    />
                </Link>
            </div>
        </section>
    );
}
