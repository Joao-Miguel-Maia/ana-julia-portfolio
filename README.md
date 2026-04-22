# Ana Júlia Melo — Portefólio

Website pessoal da Ana Júlia Melo, estudante de Mestrado Integrado em
Arquitetura no ISCTE-IUL.

## Stack

- Next.js 14 (App Router)
- Tailwind CSS 3
- Framer Motion
- next-themes (claro/escuro)
- lucide-react

## Correr localmente

```bash
npm install
npm run dev
# abre http://localhost:3000
```

## Build de produção

```bash
npm run build
npm run start
```

## Variáveis de ambiente

Ver `.env.example`.

- `NEXT_PUBLIC_SITE_URL` — URL pública usada pela metadata, OG e sitemap.

## Deploy

Pensado para correr em Vercel, mas funciona em qualquer host que suporte
Next.js 14.

## Estrutura

```
app/
  components/       → UI por secção
  lib/              → providers (tema)
  globals.css       → tokens de design (paleta pastel)
  layout.js         → fontes + metadata + shell
  page.js           → composição da home
public/
  images/           → fotos / ilustrações
```

## Paleta

Creme quente + sálvia (accent) + lavanda + pêssego/terracota — uma leitura
*pastel artsy* sem cair no rosa princesa.
