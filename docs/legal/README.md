# Documentos legais

A Política de Privacidade e os Termos de Uso do APRAS ficam em:

- [`frontend/src/features/legal/content/politica-de-privacidade.md`](../../frontend/src/features/legal/content/politica-de-privacidade.md) — servida em `/privacidade`
- [`frontend/src/features/legal/content/termos-de-uso.md`](../../frontend/src/features/legal/content/termos-de-uso.md) — servida em `/termos`

Os arquivos vivem dentro do frontend porque o app importa o texto deles diretamente (`?raw`): o que a pessoa lê na tela é exatamente o que foi revisado aqui, sem cópia.

## Antes de publicar

1. Preencher todos os campos marcados com `[PREENCHER: …]` (controlador, CPF/CNPJ, endereço, encarregado, região do banco, prazos, foro, domínio). Enquanto não forem preenchidos, eles aparecem destacados na página.
2. Revisar com um advogado. Os textos foram escritos a partir dos dados que o código coleta hoje (modelos em `backend/app/models/`), mas não substituem parecer jurídico.
3. Confirmar a região do banco Neon e as garantias contratuais de transferência internacional de Vercel, Neon e Resend.

## Quando mudar um texto

- Atualize o campo **Versão** no topo dos dois arquivos e `TERMS_VERSION` em `backend/app/core/legal.py` (o teste `frontend/src/features/legal/__tests__/legal.test.tsx` confere a versão).
- Contas novas passam a registrar a nova versão em `user.terms_version` / `user.terms_accepted_at`. Hoje não há fluxo de **novo aceite** para quem já tem conta: se a mudança for relevante, é preciso avisar os usuários (e, se necessário, criar esse fluxo).
- Se um módulo novo passar a coletar dados pessoais, atualize a seção 2 da Política.
