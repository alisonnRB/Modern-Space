import Image from "next/image";
import trash from "@/assets/cart_card/Trash.png";
import { useCart } from "@/script/cartContext";
import { finalPrice, formatPrice, productHref } from "@/script/format";
import Link from "next/link";

export default function CardCart({ item }) {
    const { addItemToCart, removeItemFromCart, removeItemAllFromCart, closeCart } = useCart();

    return (
        <li className="w-full bg-white p-3">
            <div className="flex items-start gap-4 border-b-4 border-main pb-3">
                <div className="relative size-20 shrink-0 bg-motion">
                    <Image src={item.src} alt="" fill sizes="80px" className="object-contain p-1" />
                </div>

                <Link href={productHref(item)} onClick={closeCart} className="min-w-0 flex-1">
                    <h3 className="text-lg">{item.nome}</h3>
                </Link>

                <button type="button" aria-label={`Remover ${item.nome}`} className="-m-2 p-3" onClick={() => removeItemAllFromCart(item)}>
                    <Image src={trash} alt="" className="size-4" />
                </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center bg-motion">
                    <button type="button" aria-label="Diminuir quantidade" className="size-10" onClick={() => removeItemFromCart(item)}>&minus;</button>
                    <span className="min-w-8 text-center">{item.quantity}</span>
                    <button type="button" aria-label="Aumentar quantidade" className="size-10" onClick={() => addItemToCart(item)}>+</button>
                </div>

                <p className="text-xl">{formatPrice(finalPrice(item) * item.quantity)}</p>
            </div>
        </li>
    );
}
