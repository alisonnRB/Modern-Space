# 🪑 Modern Space

**Modern Space** é um site de apresentação para uma loja de móveis planejados e modulados, com foco em design moderno e elegante. O projeto exibe uma linha de produtos sofisticados, categorias e promoções, oferecendo uma experiência visual imersiva para os amantes de decoração e móveis de alta qualidade.

![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000?logo=vercel)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css)

## 🚀 Demonstração

Acesse o site em produção: [https://modern-space-zeta.vercel.app/](https://modern-space-zeta.vercel.app/)

## ✨ Sobre o Projeto

O Modern Space foi criado para ser a vitrine digital de uma loja de móveis que combina elegância, funcionalidade e design contemporâneo. O site apresenta de forma clara e atraente as linhas de móveis planejados e modulados, destacando promoções e produtos populares.

### Navegação e Seções

- **Hero:** Apresentação visual impactante com a chamada "Design Moderno".
- **Produtos:** Destaque para as linhas de móveis planejados e modulados, com descrições que enfatizam personalização e otimização de espaços.
- **Categorias:** Área para navegação por tipos de produtos.
- **Promoção:** Destaque para ofertas especiais, como a "Cadeira Decorativa" com desconto.
- **Populares:** Exibição de produtos em destaque com preços.

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído com as seguintes tecnologias:

- **[Next.js 16](https://nextjs.org/):** Framework React para renderização e estruturação do site.
- **[React 19](https://react.dev/):** Biblioteca para construção da interface do usuário.
- **[Tailwind CSS 4](https://tailwindcss.com/):** Framework de CSS utilitário para estilização rápida e responsiva.
- **[Docker](https://www.docker.com/):** Imagem de produção e ambiente de desenvolvimento.
- **[Vercel](https://vercel.com/):** Plataforma para deploy e hospedagem.

## 📦 Estrutura de Pastas

```
src/
├── app/          # Rotas (App Router), layout e estilos globais
├── assets/       # Imagens e ícones
├── components/   # Componentes de interface
└── script/       # Catálogo de produtos, carrinho e formatação
Dockerfile        # Estágios de desenvolvimento e produção
compose.yaml      # Serviços "web" (produção) e "dev"
```

## 🐳 Como Executar com Docker

Produção, em http://localhost:3000:

```bash
docker compose up -d --build
docker compose down        # para parar
```

Desenvolvimento com hot reload:

```bash
docker compose --profile dev up --build dev
```

Para usar outra porta: `PORT=8080 docker compose up -d --build`.

Alterou dependências ou arquivos de configuração? Rode novamente com `--build`.

## 💻 Como Executar sem Docker

Requer Node.js 20.9 ou superior.

```bash
git clone https://github.com/alisonnRB/Modern-Space.git
cd Modern-Space
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## 🧠 Melhorias Futuras

- Catálogo dinâmico via CMS ou API.
- Produtos nas categorias Quarto, Cozinha e Escritório.
- Fotos adicionais por produto e seleção de cor.
- Telas de login e privacidade.
