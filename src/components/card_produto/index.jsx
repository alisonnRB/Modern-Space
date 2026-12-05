import Image from "next/image";
import Link from "next/link";

import AddToCart from "@/components/ui/add_to_cart";
import { finalPrice, formatPrice, productHref } from "@/script/format";

export default function CardProduto({ item }) {
    return (
        <article className="flex h-full w-full flex-col">
            <Link href={productHref(item)} className="group flex flex-1 flex-col">
                <div className="relative aspect-4/5 w-full">
                    <div className="absolute inset-x-0 bottom-0 h-[65%] bg-motion" />
                    <Image
                        src={item.src}
                        alt={item.alt || item.nome}
                        fill
                        sizes="(min-width: 1280px) 20vw, (min-width: 768px) 30vw, 50vw"
                        className="object-contain object-bottom p-[3%] transition-transform duration-300 group-hover:scale-105"
                    />
                </div>

                <h3 className="mt-3 text-sm font-medium text-main-dark sm:text-base">{item.nome}</h3>

                <p className="flex flex-wrap gap-x-3 text-sm sm:text-base">
                    <span className="font-bold text-dark">{formatPrice(finalPrice(item))}</span>
                    {item.desconto > 0 && <s className="text-main">{formatPrice(item.price)}</s>}
                </p>
            </Link>

            <AddToCart
                product={item}
                className="mt-2 w-full border border-dark px-2 py-2 text-xs hover:bg-dark hover:text-bg sm:text-sm"
            />
        </article>
    );
}
