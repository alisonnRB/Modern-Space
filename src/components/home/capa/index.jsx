import Image from "next/image";
import HomeCapa from "@/assets/home/capa.png";

export default function Capa() {
    return (
        <section className="relative h-[70svh] min-h-96 w-full md:aspect-[1470/910] md:h-auto md:min-h-0">
            <Image
                src={HomeCapa}
                alt="Sala de estar com sofá claro, mesa de madeira e plantas"
                fill
                priority
                quality={90}
                sizes="(max-width: 767px) 160vw, 100vw"
                className="object-cover"
                draggable={false}
            />

            <h1 className="absolute inset-0 flex flex-col items-center justify-center text-center text-[clamp(2.75rem,7vw,7rem)] leading-tight text-bg">
                <span>DESIGN</span>
                <span>MODERNO</span>
            </h1>
        </section>
    );
}
