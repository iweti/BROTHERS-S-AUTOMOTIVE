# Brother’s Automotive

Site estático da BROTHER'S AUTOMOTIVE LTDA® no Jardim Tremembe, São Paulo. O projeto usa Astro, Tailwind CSS e Bun.

## Desenvolvimento

```sh
bun install
bun run dev
```

## Build estático

```sh
bun run build
bun run preview
```

O build gera os arquivos em `dist/`. Sirva essa pasta em um host estático.

## Conteúdo e fontes

- [Perfil da oficina no Google Maps](https://www.google.com/maps/place/BROTHER%27S+AUTOMOTIVE+LTDA%C2%AE/@-23.4518111,-46.5987276,17z/data=!4m6!3m5!1s0x94cef7914008e8bf:0x5e1dca766ff4da5b!8m2!3d-23.4518111!4d-46.5987276!16s%2Fg%2F11nmt33fkg?hl=pt-BR) para fotos, avaliações, horário e endereço. A nota e o total de avaliações são um retrato de 6 de dezembro de 2026.
- O WhatsApp principal aparece na placa da fachada e no [cadastro da oficina no Solutudo](https://www.solutudo.com.br/empresas/sp/s-paulo/funilaria%2Be%2Bpintura?category=funilaria+e+pintura&mais_buscadas=1&pagina=27).

Os dados comerciais ficam em `src/business.ts`. Os trechos de avaliações e as legendas ficam em `src/media.ts`. As fotos otimizadas em WebP ficam em `public/fotos/`.
