# Oficina Meu Mecânico — site institucional (demonstração)

Site de uma página para a Oficina Meu Mecânico (linha diesel, Imbiribeira – Recife/PE).
React 19 + TypeScript + Tailwind CSS 4 + Lucide, com Vite.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/ (site estático)
```

## Fontes das informações

Todo conteúdo veio de fontes públicas da própria empresa, consultadas em dez/2026:

- Instagram @oficinameumecanico: bio (fundadora, endereço, "linha diesel"), legendas e destaques
  (injeção/bicos, diagnóstico de ARLA/NOx, socorro mecânico, lava jato, gestão de frotas, aditivos,
  "à frente da oficina desde 2018", Festa Solidária).
- Google Maps "Meu Mecânico Servicos Diesel": nota 4,6 (91 avaliações), horário, telefone, fotos da estrutura.

Dados centralizados em `src/data/site.ts`.

## Imagens

- `public/img/r-*`: fotografias reais (Instagram da oficina e perfil do Google), recortadas para remover artes sobrepostas.
- Demais imagens (hero, serviços, frota): geradas por IA no Figma e marcadas no site como **Imagem ilustrativa**.
  Substitua por fotos profissionais da oficina quando houver.

## Confirmar com o proprietário antes de publicar

- WhatsApp: o site usa 55 81 99903-9933; a bio do Instagram aponta para wa.me/558199039933 (sem o 9).
- "Resgate 24h" (post de ago/2025) e horário de funcionamento (Google).
- Uso das fotos e das avaliações do Google.
