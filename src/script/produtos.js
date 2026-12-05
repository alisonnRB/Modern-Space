import cadeira from "@/assets/produtos/cadeira.png";
import mesa from "@/assets/produtos/mesa.png";
import poltrona from "@/assets/produtos/poltrona.png";
import cadeiraDecorativa from "@/assets/produtos/cadeira_decorativa.png";

const produtos = {
    produtos: [
        { categoria: "sala", nome: "POLTRONA", price: 600.00, desconto: 0.20, alt: "", src: poltrona, suma: "Esta cadeira moderna combina elegância e funcionalidade com seu design minimalista e materiais de alta qualidade. Com linhas limpas e uma estrutura leve, é perfeita para qualquer ambiente contemporâneo, proporcionando conforto ergonômico e um toque de sofisticação.", descricao: "Descrição Detalhada da Poltrona Nossa poltrona é a escolha ideal para quem busca conforto e estilo em um só produto. Com um design elegante e contemporâneo, ela se encaixa perfeitamente em qualquer ambiente, seja na sala de estar, no escritório ou no quarto. Características Principais: Estofado Confortável: A poltrona possui um estofado macio e de alta densidade, garantindo um conforto excepcional para longas horas de uso. Materiais de Qualidade: Feita com uma estrutura robusta de madeira maciça, assegurando durabilidade e resistência. Acabamento Sofisticado: O tecido de revestimento é de alta qualidade, disponível em diversas cores para combinar com a decoração do seu espaço. Design Ergonômico: O design ergonômico proporciona suporte adequado para as costas e braços", dimensoes: "", especificacoes: "", href: "", cores: ["#AEAAA4", "#7E5334", "#0D0B06"] },
        { categoria: "sala", nome: "MESA DE CENTRO", price: 200.00, desconto: 0, alt: "", src: mesa, suma: "", descricao: "", dimensoes: "", especificacoes: "", cores: ["#AEAAA4", "#7E5334", "#0D0B06"] },
        { categoria: "sala", nome: "CADEIRA DE VARANDA", price: 400.00, desconto: 0.10, alt: "", src: cadeira, suma: "", descricao: "", dimensoes: "", especificacoes: "", cores: ["#AEAAA4", "#7E5334", "#0D0B06"] },
        { categoria: "sala", nome: "CADEIRA DECORATIVA", price: 500.00, desconto: 0.20, alt: "", src: cadeiraDecorativa, suma: "", descricao: "", dimensoes: "", especificacoes: "", cores: [] },
    ]
}


export const findProduct = (nome) => produtos.produtos.find((produto) => produto.nome === nome);

export default produtos;