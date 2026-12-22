<h1 align="center">🐍 Blog da Eliziane</h1>

<p align="center">
  Meu blog pessoal e portfólio: projetos, estudos, tecnologia e outros assuntos.
</p>

<p align="center">
  <a href="https://github.com/el1ziane/el1ziane.github.io/actions/workflows/pages.yml"><img src="https://github.com/el1ziane/el1ziane.github.io/actions/workflows/pages.yml/badge.svg" alt="Situação da publicação"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-blue.svg" alt="Licença MIT"></a>
  <img src="https://img.shields.io/badge/Docusaurus-3.7-3ECC5F?logo=docusaurus&logoColor=white" alt="Docusaurus 3.7">
</p>

<p align="center">
  <a href="https://el1ziane.github.io"><strong>🌐 Acessar o blog</strong></a>
</p>

![Página inicial do blog](./static/img/og.png)

## 👋 Sobre

Aqui compartilho meus projetos e aprendizados sobre programação e tecnologia. O site é estático: os textos são escritos em Markdown e o Docusaurus os transforma em páginas prontas para o navegador.

## ✨ O que tem aqui

- ✍️ **Blog**: textos em Markdown, com tags e arquivo por data
- 📦 **Projetos**: página de portfólio
- 🙋🏻‍♀️ **Sobre**: minha apresentação e contatos
- 🌗 **Tema claro e escuro**
- 📱 **PWA**: o site pode ser instalado no celular ou no computador
- 🚀 **Publicação automática**: cada mudança na `main` atualiza o site

## 🛠️ Tecnologias

- [Docusaurus](https://docusaurus.io/pt-BR/) e [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [pnpm](https://pnpm.io/pt/), para instalar as dependências
- [GitHub Actions](https://docs.github.com/pt/actions) e [GitHub Pages](https://docs.github.com/pt/pages), para publicar

## 🚀 Como rodar no seu computador

Você precisa do [Node.js](https://nodejs.org/pt) 20 ou mais novo e do [pnpm](https://pnpm.io/pt/installation).

```bash
# 1. Baixe o código
git clone https://github.com/el1ziane/el1ziane.github.io.git
cd el1ziane.github.io

# 2. Instale as dependências
pnpm install

# 3. Abra o site em modo de desenvolvimento
pnpm start
```

O site abre em `http://localhost:3000` e se atualiza sozinho quando você salva um arquivo.

| Comando | O que faz |
| --- | --- |
| `pnpm start` | Abre o site para desenvolvimento |
| `pnpm build` | Gera a versão final na pasta `build` |
| `pnpm serve` | Mostra a versão final no seu computador |
| `pnpm lint` | Procura problemas de estilo no código |

## 📝 Como escrever um post

Crie um arquivo `.md` em `blog/`, começando com estas informações:

```md
---
slug: meu-post
title: Título do post
date: 2026-01-31
authors: Eliziane
tags: [estudos]
---

Um resumo curto do post.

<!-- truncate -->

O restante do texto.
```

O `slug` é o final do endereço do post. O que vem antes de `<!-- truncate -->` aparece como resumo na lista do blog.

## 📁 Estrutura

```text
├── .github/workflows      # Publicação e verificação automáticas
├── blog                   # Posts e autores
├── data                   # Projetos, habilidades e redes sociais
├── src
│   ├── components         # Partes reutilizáveis da interface
│   ├── css                # Estilos globais
│   ├── pages              # Páginas (início, projetos e sobre)
│   ├── plugin             # Ajustes no plugin de blog
│   └── theme              # Personalizações do tema
├── static                 # Imagens e outros arquivos públicos
└── docusaurus.config.ts   # Configuração do site
```

## 🙏 Créditos

Este blog é baseado no tema criado por [kuizuo](https://github.com/kuizuo), disponível em [kuizuo/blog](https://github.com/kuizuo/blog). Obrigada por compartilhar o código! 💙

## 📄 Licença

O código usa a [licença MIT](./LICENSE), com os direitos autorais do autor original do tema mantidos.
