# Planner Gatinhos 2027

Landing page em português para o planner de Aurora e Darwin. Projeto Next.js com App Router. As ilustrações, as prévias do planner, a fotografia e as fontes são servidas pelo próprio site.

## Rodar localmente

Use Node.js 22 ou 24. Na pasta que contém o package.json, execute:

```sh
npm ci
npm run dev
```

Acesse http://localhost:3000. Para testar a versão de produção, execute `npm run build` e depois `npm start`.

## Publicar na Vercel

1. Extraia o ZIP e envie os arquivos da pasta do projeto para um repositório Git.
2. Na Vercel, escolha **Add New → Project** e importe o repositório.
3. Em **Root Directory**, selecione a pasta que contém o package.json. Use o preset **Next.js** e as configurações padrão de build e saída.
4. Clique em **Deploy**. Nenhuma variável de ambiente é necessária.

## Editar

- `app/page.jsx` organiza as seções e contém os destinos dos links. A constante `checkout` define o endereço da oferta na Kiwify.
- `app/content.json` contém o conteúdo dos cards, o que vem no planner, as perguntas frequentes e as apresentações.
- `app/globals.css` define a tipografia, as cores, a disposição e os ajustes para celular e tablet.
- `public/arte/` contém as imagens exportadas do layout. Ao trocar uma imagem, atualize suas dimensões em `app/image-sizes.json`.

A Kiwify processa o pagamento e gerencia a entrega dos arquivos conforme a configuração do produto nessa plataforma.
