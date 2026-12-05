import Capa from "@/components/store/capa";
import Filter from "@/components/store/filter";
import Produtos from "@/components/store/produtos";

export const metadata = { title: "Loja" };

const first = (value) => (Array.isArray(value) ? value[0] : value);

export default async function Store({ searchParams }) {
    const params = await searchParams;
    const search = first(params.Search) || "";
    const type = first(params.type) || "all";

    return (
        <main>
            <Capa />
            <Filter search={search} type={type} />
            <Produtos search={search} type={type} />
        </main>
    );
}
