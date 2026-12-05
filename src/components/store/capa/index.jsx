import Image from "next/image";
import StoreCapa from "@/assets/store/capa.png";

export default function Capa() {
    return (
        <section className="relative flex h-[45svh] min-h-72 w-full items-center justify-center md:aspect-[1440/910] md:h-auto md:max-h-[85svh] md:min-h-0">
            <Image
                src={StoreCapa}
                alt="Cozinha planejada com bancada e cadeiras vermelhas"
                fill
                priority
                quality={90}
                sizes="100vw"
                className="object-cover"
                draggable={false}
            />

            <h1 className="relative bg-white/15 px-6 py-2 text-[clamp(2.75rem,7vw,7rem)] text-bg backdrop-blur-xs">ATELIER</h1>
        </section>
    );
}
