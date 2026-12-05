<div align="center">

# 🪑 Modern Space

**Loja virtual de móveis planejados e modulados, com catálogo, busca, filtros por ambiente e carrinho que persiste entre visitas.**

[![Demo](https://img.shields.io/badge/demo-online-2ea44f?style=for-the-badge&logo=vercel)](https://modern-space-zeta.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

**[🔗 Ver o site no ar](https://modern-space-zeta.vercel.app/)**

</div>

---

## 🎯 Propósito

Lojas de móveis planejados vendem algo difícil de mostrar só com foto e preço: estilo, acabamento e como a peça se encaixa em cada ambiente. O **Modern Space** é a vitrine digital de uma loja desse tipo. O cliente navega pelas linhas de produtos, filtra por cômodo (sala, quarto, cozinha, escritório), vê os detalhes de cada peça e monta um carrinho que continua lá quando ele volta.

O objetivo do projeto foi construir uma experiência de e-commerce completa no front-end, com cuidado de design, acessibilidade e organização de código, pronta para ser ligada a um back-end ou CMS.

## ✨ Funcionalidades

- **Home** com hero, linhas de produtos, categorias, promoção em destaque e produtos populares.
- **Catálogo** com filtro por ambiente e busca por nome, ambos refletidos na URL (links compartilháveis).
- **Página de produto** gerada por rota dinâmica (`/produto/[slug]`), com imagens e preço final calculado com desconto.
- **Carrinho** com adição, remoção e ajuste de quantidade, salvo no navegador e sincronizado entre abas.
- **Página 404** personalizada e layout responsivo do celular ao desktop.

## 💡 Destaques técnicos

- **Estado do carrinho com `useSyncExternalStore`**: uma store externa ao React, assinada também pelo evento `storage`, mantém várias abas abertas sincronizadas.
- **Carrinho que não fica desatualizado**: o `localStorage` guarda só o identificador e a quantidade do produto. Preço e imagem vêm sempre do catálogo, então uma mudança de preço num novo deploy aparece no carrinho de quem já tinha itens salvos. Itens inválidos são descartados na leitura.
- **Tolerante a falhas**: se o armazenamento do navegador estiver indisponível (modo privado, por exemplo), o carrinho continua funcionando em memória durante a sessão.
- **Busca e filtros guiados pela URL** com `URLSearchParams` e o App Router, sem estado duplicado.
- **Acessibilidade**: formulário com `role="search"`, `aria-label`, `aria-current` no filtro ativo e fechamento da busca com `Esc`.
- **Docker de produção enxuto**: build multi-stage com o output `standalone` do Next.js, execução como usuário sem privilégios e `HEALTHCHECK`. Um perfil `dev` no Compose oferece hot reload.

## 🛠️ Stack

| Camada | Tecnologias |
|---|---|
| Front-end | Next.js 16 (App Router), React 19 |
| Estilo | Tailwind CSS 4 |
| Qualidade | ESLint 9 (`eslint-config-next`) |
| Infra | Docker (multi-stage), Docker Compose, Vercel |

## 🚀 Como executar

### Com Docker

```bash
docker compose up -d --build                 # produção em http://localhost:3000
docker compose --profile dev up --build dev  # desenvolvimento com hot reload
docker compose down                          # parar
```

Para usar outra porta: `PORT=8080 docker compose up -d --build`. Depois de alterar dependências ou arquivos de configuração, rode de novo com `--build`.

### Sem Docker (Node.js 20.9+)

```bash
git clone https://github.com/alisonnRB/Modern-Space.git
cd Modern-Space
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## 📁 Estrutura

```
src/
├── app/          # Rotas (App Router): home, catálogo, produto/[slug], 404
├── assets/       # Imagens e ícones
├── components/   # Header, busca, filtros, cards, carrinho, footer
└── script/       # Catálogo de produtos, store do carrinho e formatação de preços
Dockerfile        # Estágios de desenvolvimento e produção
compose.yaml      # Serviços "web" (produção) e "dev"
```

## 🗺️ Próximos passos

- Catálogo dinâmico via CMS ou API.
- Mais produtos nas categorias Quarto, Cozinha e Escritório.
- Galeria com várias fotos por produto e seleção de cor.
- Login e checkout.

## 👤 Autor

Desenvolvido por **Álison De Rozado Batista**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alisonrbatista/)
[![Portfólio](https://img.shields.io/badge/Portf%C3%B3lio-111111?style=flat-square&logo=vercel&logoColor=white)](https://new-portifolio-iota.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/alisonnRB)
