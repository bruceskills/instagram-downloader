# instagram-downloader

CLI em Node.js/TypeScript para obter metadados e baixar vídeos de posts e reels públicos do Instagram.

## Requisitos

- [Node.js](https://nodejs.org/) 20 ou superior
- npm

## Instalação

### Uso global via npx (recomendado)

Não é necessário instalar o pacote localmente:

```bash
npx instagram-downloader "https://www.instagram.com/p/SHORTCODE"
```

### Instalação local (desenvolvimento)

```bash
git clone https://github.com/bruceskills/instagram-downloader.git
cd instagram-downloader
npm install
npm run build
```

Após o build, você pode usar:

```bash
npx . "https://www.instagram.com/p/SHORTCODE"
# ou
npm link
instagram-downloader "https://www.instagram.com/p/SHORTCODE"
```

### Variáveis de ambiente (opcional)

Copie o arquivo de exemplo e ajuste se necessário:

```bash
cp .env.example .env
```

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `API_URL` | Endpoint GraphQL do Instagram | `https://www.instagram.com/api/` |
| `API_GRAPHQL_URL` | Base URL das páginas de post | `https://www.instagram.com/p/` |
| `INSTAGRAM_URL` | URL usada quando nenhum argumento é passado na CLI | — |

## Uso

```bash
instagram-downloader <url> [opções]
```

### Opções

| Opção | Descrição |
|-------|-----------|
| `--download`, `-d` | Baixa o arquivo MP4 para o diretório atual |
| `--help`, `-h` | Exibe a ajuda |

### Exemplos

Obter metadados (JSON no stdout):

```bash
npx instagram-downloader "https://www.instagram.com/p/DYNnM2RpPuH"
```

Baixar o vídeo:

```bash
npx instagram-downloader "https://www.instagram.com/p/DYNnM2RpPuH" --download
```

URL via variável de ambiente:

```bash
INSTAGRAM_URL="https://www.instagram.com/reel/SHORTCODE" npx instagram-downloader -d
```

Exemplo de saída:

```json
{
  "postId": "DYNnM2RpPuH",
  "filename": "DYNnM2RpPuH-1717000000.mp4",
  "videoUrl": "https://...",
  "width": "1080",
  "height": "1920",
  "thumbnail": "https://..."
}
```

### Scripts npm (desenvolvimento)

```bash
npm run dev -- "https://www.instagram.com/p/SHORTCODE" -d   # hot reload
npm run build                                                # lint + type-check + bundle
npm start -- "https://www.instagram.com/p/SHORTCODE"           # executa dist/main.js
```

## Como funciona

1. Extrai o shortcode da URL (post `/p/` ou reel `/reel/`).
2. Tenta obter o vídeo via scraping da página HTML (meta tags `og:video`).
3. Se falhar, usa fallback via API GraphQL interna do Instagram.
4. Com `--download`, grava o MP4 no diretório atual.

## Desenvolvimento

```bash
npm install
npm run lint
npm run type-check
npm run build
```

## Aviso legal

Este projeto **não é afiliado, endossado ou mantido pelo Instagram ou Meta**.

- O uso desta ferramenta pode violar os [Termos de Uso do Instagram](https://help.instagram.com/581066074582870). Utilize por sua conta e risco.
- Baixe apenas conteúdo para o qual você possui direitos ou permissão explícita do autor.
- Respeite direitos autorais e leis aplicáveis na sua jurisdição.
- Posts privados, restritos ou protegidos podem não funcionar.
- O Instagram altera APIs e páginas com frequência; o funcionamento pode ser interrompido sem aviso.
- Os autores não se responsabilizam por uso indevido, bloqueios de conta ou violações legais decorrentes do uso desta ferramenta.

## Licença

[ISC](LICENSE)
