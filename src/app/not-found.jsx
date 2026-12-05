import Link from "next/link";

export const metadata = { title: "Página não encontrada" };

export default function NotFound() {
    return (
        <main className="flex min-h-[80svh] flex-col items-center justify-center gap-4 px-6 pt-16 text-center">
            <p className="text-8xl font-extrabold text-motion sm:text-9xl">404</p>
            <h1 className="text-2xl font-bold text-dark">Página não encontrada</h1>
            <p className="max-w-sm text-main-dark">O endereço pode ter mudado ou o produto não está mais disponível.</p>
            <Link href="/store/produtos" className="mt-2 bg-dark px-6 py-3 text-sm font-semibold text-white">
                VOLTAR À LOJA
            </Link>
        </main>
    );
}
