const title = "text-xl font-bold lg:text-[clamp(1.25rem,1.7vw,2.25rem)]";
const text = "text-sm font-bold leading-relaxed lg:text-[clamp(0.875rem,0.9vw,1.15rem)]";

export default function About() {
    return (
        <section id="sobre" className="flex scroll-mt-14 gap-4 px-4 sm:px-[3%]">
            <p aria-hidden="true" className="text-vertical hidden self-center text-3xl font-extrabold md:block">
                ATELIER
            </p>

            <div className="mx-auto grid w-full max-w-5xl items-start gap-8 pb-4 sm:grid-cols-2 md:justify-items-center">
                <article className="flex w-full flex-col md:max-w-72">
                    <div className="flex items-end bg-main px-4 pb-3 pt-20 sm:pt-28">
                        <h2 className={`${title} text-bg`}>MÓVEIS<br />PLANEJADOS</h2>
                    </div>
                    <p className={`${text} px-4 py-3 text-dark`}>
                        Explore nossa linha de móveis planejados, projetados para trazer elegância e eficiência ao seu lar. Com design moderno e sob medida, nossas peças otimizam cada espaço, oferecendo funcionalidade e estilo incomparáveis. Personalize seu ambiente e viva o melhor do conforto e sofisticação!
                    </p>
                </article>

                <article className="flex w-full flex-col md:max-w-md">
                    <div className="flex items-end px-4 pb-3 sm:pt-20">
                        <h2 className={`${title} text-dark`}>MÓVEIS<br />MODULADOS</h2>
                    </div>
                    <div className="bg-main px-4 py-4">
                        <p className={`${text} max-w-[32ch] text-white`}>
                            Descubra nossos móveis modulados, perfeitos para otimizar seu espaço com estilo e funcionalidade. Com design moderno e versátil, nossas peças se adaptam às suas necessidades, criando ambientes personalizados e organizados. Transforme sua casa com soluções inteligentes e elegantes!
                        </p>
                    </div>
                </article>
            </div>
        </section>
    );
}
