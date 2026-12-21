# Portfólio Acadêmico — Marcos David Alves Garcia

Site estático (HTML, CSS e JavaScript puros, sem dependências de build) feito
para ser publicado gratuitamente no GitHub Pages.

```
.
├── index.html               → página inicial (céu de conquistas, destaques, áreas)
├── 404.html                 → página de erro personalizada (GitHub Pages)
├── conquistas/index.html    → linha do tempo completa de conquistas (filtros por ano/área)
├── trajetoria/index.html    → narrativa por capítulos da trajetória
├── sobre/index.html         → apresentação pessoal
├── projetos/index.html      → projetos digitais e produções
│   ├── terra-de-brasa/      → vídeos do projeto Terra de Brasa
│   └── onrico/              → vídeo do projeto ONriço
├── shotgun-farmers-3d/      → protótipo jogável 3D
├── assets/                  → imagens locais em domínio público (ex.: pintura da home)
├── style.css                → identidade visual base (todas as páginas)
├── redesign.css             → camada visual nova, carregada depois de style.css
├── site-settings.js         → preferências: tradução PT/EN + Modo Lite
├── script.js                → menu, filtros, diálogos, revelação em rolagem
├── robots.txt
├── sitemap.xml
└── galeria/                 → museu-biblioteca virtual 3D e seus módulos
```

### Como as camadas funcionam

- **`style.css`** é a base (tokens, componentes, páginas internas) e **não foi
  reescrito**; **`redesign.css`** é carregado **depois** dele em todas as
  páginas e adiciona a linguagem visual nova (herói cinematográfico,
  constelação de conquistas, medalhão, placas sólidas, cabeçalhos com índice
  romano, página 404). Assim, mudanças visuais ficam concentradas num arquivo.
- **`site-settings.js`** mantém o tradutor PT/EN (casa o texto exato com o
  dicionário `translations`) e o Modo Lite. **Todo texto novo em HTML precisa
  de entrada correspondente no dicionário**, senão permanece em português
  quando o visitante ativa o inglês.
- O museu 3D (`galeria/`) tem CSS próprio (`estilo.css`, `museu.css`,
  `toca-discos.css`) e **não** usa `redesign.css`.

---

## 1. Endereço do site (já configurado)

Todos os arquivos já apontam para a URL real do projeto:
`https://davidgarcia15.github.io/marcosdavidalvesgarcia.github.io./`
(repositório `marcosdavidalvesgarcia.github.io.`, conta `DavidGarcia15` — como
o nome do repositório não é exatamente `davidgarcia15.github.io`, o GitHub
publica como site de projeto, com esse caminho mais longo; o site funciona
normalmente nele). Isso já está refletido em:

- `index.html` (tag `<link rel="canonical">`, `og:url` e o JSON-LD)
- `conquistas/index.html`, `trajetoria/index.html`, `sobre/index.html`,
  `projetos/index.html`, `projetos/terra-de-brasa/index.html`,
  `projetos/onrico/index.html` e `shotgun-farmers-3d/index.html`
  (canonical e metadados sociais)
- `404.html` (canonical e metadados sociais)
- `galeria/index.html` (canonical e metadados sociais)
- `robots.txt` (linha `Sitemap:`)
- `sitemap.xml` (todas as tags `<loc>`)

Se um dia renomear o repositório ou trocar de usuário, procure e substitua
`davidgarcia15.github.io/marcosdavidalvesgarcia.github.io.` nesses arquivos
(a forma mais rápida é uma busca global no repositório).

---

## 2. Atualizar e publicar no GitHub Pages

Este portfólio já está configurado no repositório `DavidGarcia15/marcosdavidalvesgarcia.github.io.`.
Para publicar uma atualização, envie os arquivos modificados mantendo a estrutura de pastas e faça o commit na branch `main`. O GitHub Pages está configurado para publicar a raiz (`/`) dessa branch.

Depois do commit, confira a publicação em:
`https://davidgarcia15.github.io/marcosdavidalvesgarcia.github.io./`

Se uma alteração não aparecer imediatamente, atualize a página sem usar o cache do navegador e confira o estado da publicação em **Settings → Pages**.

Se quiser que o site fique na raiz do seu usuário (sem `/SEU-REPOSITORIO/`
na URL), o nome do repositório precisa ser exatamente
`SEU-USUARIO.github.io` — nesse caso, os links internos do site (que usam
caminhos relativos) continuam funcionando normalmente.

---

## 3. Checklist antes de tornar o site público

- [x] URL real já configurada em todos os arquivos (seção 1).
- [x] Revisei a seção **ExpressArte 2015**: a matéria do Blog do Carlos
      Britto confirma a seleção do desenho “A Luta do Povo Sertanejo” na
      relação parcial publicada em 20/10/2015. O 1º lugar e o notebook
      recebido como prêmio foram acrescentados conforme relato do estudante;
      a matéria não detalha esses dois pontos.
- [ ] Antes de adicionar uma foto, confirme a autorização e otimize o arquivo;
      crie a pasta `assets/` somente quando houver imagens escolhidas para publicar.
- [ ] Se for adicionar imagens de certificados, conferi se não expõem CPF,
      data de nascimento completa, QR Code de verificação ou outros dados
      que não precisam ser públicos.
- [ ] Testei o menu mobile e os filtros da página de Conquistas no celular.
- [ ] Testei a navegação por teclado (Tab) e o foco visível nos links.
- [ ] Testei o site com "reduzir movimento" ativado no sistema — as
      animações devem ser praticamente eliminadas.
- [ ] Testei a galeria 3D no computador, incluindo saída do Pointer Lock,
      abertura e fechamento de painéis e circulação pelas quatro salas.
- [ ] Testei a versão leve da galeria em celulares reais, incluindo rolagem,
      player de música, perguntas à Atena e carregamento das imagens.
- [ ] Abri a URL pública em uma aba anônima para confirmar que carrega.
- [ ] Verifiquei, no celular e no computador, se nenhum texto está cortado
      ou sobreposto.

### Nota sobre privacidade

Como este é o portfólio de um estudante menor de idade, o site **não inclui**
data de nascimento completa, nome da escola, endereço residencial, telefone
ou CPF em nenhum lugar — nem no conteúdo visível, nem nos dados estruturados
(JSON-LD). A localização aparece apenas de forma genérica (Petrolina, PE).
Vale uma conferência final em família antes de publicar — especialmente
sobre incluir ou não uma foto, e sobre quais imagens de certificado (se
houver) serão mostradas.

---

## 4. Google Search Console

Depois que o site estiver no ar:

1. Acesse [search.google.com/search-console](https://search.google.com/search-console).
2. Adicione uma propriedade do tipo **"Prefixo do URL"** com o endereço
   completo do site (ex.: `https://davidgarcia15.github.io/marcosdavidalvesgarcia.github.io./`).
3. Verifique a propriedade pelo método **"Tag HTML"**: o Search Console
   fornecerá uma tag `<meta name="google-site-verification" ...>` — adicione
   essa tag dentro do `<head>` de `index.html`, publique a alteração e
   clique em "Verificar".
4. Em **Sitemaps**, envie o endereço `sitemap.xml` (ex.:
   `https://davidgarcia15.github.io/marcosdavidalvesgarcia.github.io./sitemap.xml`).
5. Em **Inspeção de URL**, cole a URL da página inicial e clique em
   **"Solicitar indexação"**.
6. Repita a inspeção/solicitação para `/conquistas/` e `/sobre/`.
7. Acompanhe periodicamente:
   - **Cobertura/Páginas**: mostra o que já foi indexado e eventuais erros.
   - **Desempenho**: impressões, cliques e as consultas que levam ao site.
   - **Melhorias/Dados estruturados**: confirma se o Google leu o JSON-LD
     corretamente.

Solicitar indexação **não obriga** o Google a indexar a página, e o processo
pode levar de alguns dias a algumas semanas, dependendo da autoridade do
domínio e de outros fatores. Isso é normal.

Referências oficiais usadas neste projeto:
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=pt-br)
- [Search Console: primeiros passos](https://developers.google.com/search/docs/monitor-debug/search-console-start?hl=pt-BR)
- [Structured data: ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)

---

## 5. Checklist técnico de SEO já aplicado

- [x] Título e meta description únicos em cada página.
- [x] Um único `<h1>` por página, refletindo o conteúdo.
- [x] Nome completo em texto HTML real (não em imagem) no título, H1 e corpo.
- [x] Conteúdo principal presente no HTML, sem depender de JavaScript — os
      filtros da página de Conquistas apenas ocultam visualmente com
      `[hidden]`; nada é removido do HTML.
- [x] Tags `canonical` em todas as páginas.
- [x] `robots.txt` liberando o rastreamento e apontando para o sitemap.
- [x] `sitemap.xml` com todas as páginas públicas (9 URLs).
- [x] Página `404.html` personalizada (servida pelo GitHub Pages em URLs
      inexistentes), com `noindex` e links de volta ao conteúdo.
- [x] Dados estruturados JSON-LD (`Person` dentro de `ProfilePage`) na
      página inicial, com apenas informações verificadas.
- [x] Open Graph e cartões Twitter básicos para compartilhamento em redes sociais.
- [x] Favicon original (SVG embutido, sem dependência externa).
- [x] HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`).
- [x] Responsivo (menu mobile, grades fluidas, texto legível em telas pequenas).
- [x] Foco de teclado visível e link "Pular para o conteúdo".
- [x] `prefers-reduced-motion` respeitado.
- [x] Páginas principais sem bibliotecas JavaScript pesadas; a galeria carrega
      Three.js apenas na experiência 3D para telas maiores. Fontes e obras
      externas são carregadas sob demanda conforme a página acessada.
- [x] URL real configurada em todos os arquivos (seção 1).
- [ ] **Pendente do seu lado:** depois que o site estiver no ar, validar o
      JSON-LD em [validator.schema.org](https://validator.schema.org)
      colando `https://davidgarcia15.github.io/marcosdavidalvesgarcia.github.io./`.

---

## 6. Informações já publicadas vs. pendentes de confirmação

### Publicadas (14 registros no catálogo)
- TNBio 2026 — medalha de ouro
- OBGP 2026 — medalha de prata
- 16ª Olimpíada de Literatura 2026 — medalha de bronze; categoria Júnior 29; obra *A Revolução dos Bichos*; 884/1.000 pontos; 299º lugar
- 21ª OBMEP 2026 — Menção Honrosa Nacional (não é medalha; repetição do resultado de 2025)
- ONHB 2025 — avanço até a 3ª fase
- OBLI 2025 — participação
- OBGP 2025 — medalha de bronze
- OBMF 2025 — medalha de prata
- OBGE 2025 — medalha de prata
- 20ª OBMEP 2025 — Menção Honrosa Nacional (não é medalha)
- ONHB 2024 — avanço até a 2ª fase
- OBGP 2024 — medalha de bronze
- Olimpíada Mandacaru de Matemática 2023 — 3º lugar / bronze
- ExpressArte 2015 — 1º lugar em desenho, com “A Luta do Povo Sertanejo” e notebook como prêmio, conforme relato do estudante; a matéria do Carlos Britto confirma a seleção da produção na relação parcial, mas não registra a classificação final nem a premiação.

### Pendentes (não publicadas como fato definitivo)
- Classificação no processo seletivo do IFSertãoPE (Técnico em
  Agropecuária, Campus Petrolina Zona Rural) — só deve ser publicada
  mediante confirmação e comprovante, sem afirmar matrícula ou frequência.
- Curso de Informática na Prepara IA — situação e previsão de conclusão podem
  ser atualizadas quando houver confirmação dos dados finais.
- Links públicos para projetos de programação e perfis profissionais.
- Foto de perfil (opcional).

Assim que tiver os certificados ou confirmações, me envie (ou peça para
adicionar) que atualizo a página de Conquistas e, se for o caso, o JSON-LD.

---

## 7. Fontes consultadas nesta pesquisa

- Seleta Educação — [OBGP](https://www.seletaeducacao.com.br/obgp), [TNBio](https://www.seletaeducacao.com.br/tnbio), [OBMF](https://www.seletaeducacao.com.br/obmf)
- [OBMEP — regulamento da 20ª edição](https://20a.obmep.org.br/regulamento.htm)
- [Olimpíada Mandacaru de Matemática — provas anteriores](https://olimpiadamandacaru.com.br/provas-anteriores/)

Uma busca pelo nome completo do estudante não retornou páginas públicas que
já o mencionem associado a essas competições — o que é esperado, já que
listas de resultados nominais nem sempre ficam publicamente acessíveis.
Nenhuma afirmação de "lista oficial encontrada" foi feita neste portfólio.
Também não foi localizada, nesta pesquisa, uma página pública específica
sobre o evento "ExpressArte" em Petrolina — por isso esse registro permanece
como pendente até a conferência do certificado.

---

## 8. Limitações conhecidas

- O JSON-LD usa apenas o distrito/cidade (Petrolina, PE) como localização,
  nunca endereço completo.
- Não há fotos nem imagens de certificados incluídas por enquanto. A pasta
  `assets/` contém apenas `noite-estrelada.jpg`, reprodução em domínio público
  da pintura de Van Gogh usada na home e no museu 3D (a URL original do
  Wikimedia deixou de servir miniaturas). Novas imagens só devem entrar após
  autorização e revisão de privacidade.
- A URL pública atual corresponde ao nome literal do repositório, que termina
  em ponto. Se o repositório for renomeado, atualize canonical, Open Graph,
  JSON-LD, robots.txt e sitemap.xml em conjunto.
- Como não há como verificar de forma independente o conteúdo de
  certificados que não foram enviados, as conquistas foram registradas tal
  como informadas, sinalizando com clareza o que ainda depende de
  confirmação (seção 6).
