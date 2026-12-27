<p align="center">
  <img alt="Preview do projeto" src="./public/images/preview.png" width="100%">
</p>
<h1 align="center">Link In Bio</h1>

<p align="center">
  Página pessoal de link in bio: É um cartão de visitas digital responsivo que centraliza meus principais projetos, redes sociais e meios de contato em um único lugar, com suporte nativo a temas claro (light) e escuro (dark).
</p>

<p align="center">
  <a href="#sobre-o-projeto">Sobre</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#funcionalidades">Funcionalidades</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#tecnologias">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#como-rodar-o-projeto">Como rodar</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#estrutura-do-projeto">Estrutura</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#contato">Contato</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#licença">Licença</a>
</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/static/v1?label=license&message=MIT&color=49AA26&labelColor=000000">
  <img alt="Status" src="https://img.shields.io/static/v1?label=status&message=concluido&color=blue&labelColor=000000">
</p>

## Sobre o projeto

Este projeto é a minha página de **link in bio**: uma landing page simples e responsiva que centraliza os links mais importantes do meu perfil profissional como o GitHub, LinkedIn, redes sociais e canais de contato em uma única URL, fácil de compartilhar em qualquer lugar (currículo, assinatura de e-mail, bio de redes sociais, etc.).

Esta é a versão reescrita em **Angular** do projeto original (feito em HTML, CSS e JavaScript puro). A interface e o comportamento são os mesmos do original, organizados em componentes Angular.

## Funcionalidades

- Alternância entre tema **claro** e **escuro**, com persistência da escolha no `localStorage`
- Layout responsivo, adaptado para diferentes tamanhos de tela
- Lista de links principais e ícones de redes sociais
- Página de erro ("Portfólio em construção") em rota separada (`/erro`)

## Tecnologias

Esse projeto foi desenvolvido com:

- **Angular** `^21.2.0`
- **TypeScript** `~5.9.2`
- **RxJS**
- **Vitest** + **jsdom** (testes)
- **Ionicons:** para os ícones de redes sociais (via CDN)
- **Git** e **GitHub:** para versionamento

## Como rodar o projeto

### Pré-requisitos
- Ter o [Git](https://git-scm.com/) instalado
- Node.js `^20.19.0`, `^22.12.0` ou `>=24.0.0`
- npm

### Passo a passo

```bash
# clone o repositório
git clone https://github.com/MessiasLim/link-in-bio.git

# entre na pasta do projeto Angular
cd link-in-bio/linktree-angular

# instale as dependências
npm install

# inicie o servidor de desenvolvimento
npm start
```

Acesse **http://localhost:4200/**.

| Comando                     | Descrição                                            |
| ---------------------------- | ----------------------------------------------------- |
| `npm start`                  | Servidor de desenvolvimento                            |
| `npm run build`              | Build de produção                                      |
| `npx ng test --watch=false`  | Executa os testes uma vez                              |

## Estrutura do projeto

```text
linktree-angular/
├── angular.json
├── LICENSE
├── package.json
├── README.md
├── public/
│   ├── favicon.ico
│   └── images/
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css
    └── app/
        ├── app.ts
        ├── app.config.ts
        ├── app.routes.ts
        └── pages/
            ├── home/
            │   ├── home.ts
            │   ├── home.html
            │   ├── home.css
            │   └── home.spec.ts
            └── erro/
                ├── erro.ts
                ├── erro.html
                ├── erro.css
                └── erro.spec.ts
```

## Contato

- GitHub: [github.com/MessiasLim](https://github.com/MessiasLim)
- LinkedIn: [linkedin.com/in/messias-lima](https://www.linkedin.com/in/messias-lima-1685892b5/)
- Instagram: [@messias.lima_](https://www.instagram.com/messias.lima_)

## Licença

Esse projeto está sob a licença **MIT**, sinta-se à vontade para usá-lo como base para o seu próprio link in bio, dando os devidos créditos.

---

Feito por [Messias Lima](https://github.com/MessiasLim)
