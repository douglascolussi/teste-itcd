# Graph Report - teste-itcd  (2026-11-24)

## Corpus Check
- 102 files · ~32,117 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 779 nodes · 1002 edges · 40 communities (11 shown, 29 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `da57241f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ConjugePage
- RuralPage
- DividasPage
- AliquotasPage
- HerdeiroPage
- UrbanoPage
- compilerOptions
- EmpresaPage
- DeclarantePage
- ArquivosPage
- guiaSteps.ts
- SemoventesPage
- NumerariosPage
- DadosGeraisPage
- PendentesDistribuicaoPage
- TitulosPage
- package.json
- VeiculoPage
- OutrosPage
- DivisaoBensPage
- EquipamentoAgricolaPage
- PessoasPage
- DoadorPage
- DonatarioPage
- SeparandaPage
- GraosPage
- InventariantePage
- dividasPage.ts
- pessoasPage.ts
- SeparandoPage
- AdvogadoPage
- Regra: Análise do Código Fonte ITCD e Graphify
- commands.ts
- empresaPage.ts
- equipamentoAgricolaPage.ts
- graosPage.ts
- ruralPage.ts
- Regras de Desenvolvimento e Análise: Automação de Testes ITCD

## God Nodes (most connected - your core abstractions)
1. `RuralPage` - 50 edges
2. `DividasPage` - 46 edges
3. `HerdeiroPage` - 40 edges
4. `PessoasPage` - 38 edges
5. `UrbanoPage` - 37 edges
6. `EmpresaPage` - 32 edges
7. `SemoventesPage` - 27 edges
8. `ArquivosPage` - 26 edges
9. `DeclarantePage` - 26 edges
10. `AliquotasPage` - 23 edges

## Surprising Connections (you probably didn't know these)
- `AdvogadoPage` --inherits--> `PessoasPage`  [EXTRACTED]
  cypress/support/pageobjects/guia/pessoas/advogadoPage.ts → cypress/support/pageobjects/guia/pessoas/pessoasPage.ts
- `ConjugePage` --inherits--> `PessoasPage`  [EXTRACTED]
  cypress/support/pageobjects/guia/pessoas/conjugePage.ts → cypress/support/pageobjects/guia/pessoas/pessoasPage.ts
- `DoadorPage` --inherits--> `PessoasPage`  [EXTRACTED]
  cypress/support/pageobjects/guia/pessoas/doadorPage.ts → cypress/support/pageobjects/guia/pessoas/pessoasPage.ts
- `DonatarioPage` --inherits--> `PessoasPage`  [EXTRACTED]
  cypress/support/pageobjects/guia/pessoas/donatarioPage.ts → cypress/support/pageobjects/guia/pessoas/pessoasPage.ts
- `FalecidoPage` --inherits--> `PessoasPage`  [EXTRACTED]
  cypress/support/pageobjects/guia/pessoas/falecidoPage.ts → cypress/support/pageobjects/guia/pessoas/pessoasPage.ts

## Import Cycles
- None detected.

## Communities (40 total, 29 thin omitted)

### Community 0 - "ConjugePage"
Cohesion: 0.05
Nodes (9): divisaoBensElements, conjugeElements, falecidoElements, herdeiroElements, ConjugePage, FalecidoPage, cadastrarHerdeiroAscendente(), cadastrarHerdeiroFilho() (+1 more)

### Community 3 - "AliquotasPage"
Cohesion: 0.07
Nodes (5): aliquotasElements, AliquotasPage, DadosAliquotaFixa, AliquotasProgressivasPage, DadosAliquotaProgressiva

### Community 6 - "compilerOptions"
Cohesion: 0.07
Nodes (27): cypress, cypress/fixtures/*, cypress/support/elements/*, cypress/support/pageobjects/*, cypress/support/steps/*, cypress/**/*.ts, DOM, ES6 (+19 more)

### Community 10 - "guiaSteps.ts"
Cohesion: 0.11
Nodes (10): guiaElements, loginElements, GuiaPage, LoginPage, criarGuiasParaTodosTiposENaturezas(), criarGuiaViaApi(), gerarCpfAleatorio(), gerarPayloadJsonPadraoGuia() (+2 more)

### Community 16 - "package.json"
Cohesion: 0.10
Nodes (20): @badeball/cypress-cucumber-preprocessor, @bahmutov/cypress-esbuild-preprocessor, cypress, esbuild, description, devDependencies, @badeball/cypress-cucumber-preprocessor, @bahmutov/cypress-esbuild-preprocessor (+12 more)

### Community 27 - "dividasPage.ts"
Cohesion: 0.27
Nodes (3): semoventesElements, urbanoElements, dividasElements

### Community 28 - "pessoasPage.ts"
Cohesion: 0.31
Nodes (3): advogadoElements, pessoasElements, separandoElements

### Community 31 - "Regra: Análise do Código Fonte ITCD e Graphify"
Cohesion: 0.50
Nodes (3): Contexto de Diretórios, Diretrizes de Execução, Regra: Análise do Código Fonte ITCD e Graphify

### Community 37 - "Regras de Desenvolvimento e Análise: Automação de Testes ITCD"
Cohesion: 0.50
Nodes (3): 1. Referência Obrigatória ao Código-Fonte da Aplicação (ITCD), 2. Fluxo Obrigatório de Trabalho para Criação/Manutenção de Testes, Regras de Desenvolvimento e Análise: Automação de Testes ITCD

## Knowledge Gaps
- **38 isolated node(s):** `Cypress`, `Chainable`, `DadosAliquotaFixa`, `DadosAliquotaProgressiva`, `TipoOperacaoDef` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PessoasPage` connect `PessoasPage` to `ConjugePage`, `HerdeiroPage`, `guiaSteps.ts`, `DoadorPage`, `DonatarioPage`, `SeparandaPage`, `InventariantePage`, `pessoasPage.ts`, `SeparandoPage`, `AdvogadoPage`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **Why does `OutrosPage` connect `OutrosPage` to `ConjugePage`, `guiaSteps.ts`, `dividasPage.ts`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Why does `ArquivosPage` connect `ArquivosPage` to `guiaSteps.ts`, `dividasPage.ts`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **What connects `Cypress`, `Chainable`, `DadosAliquotaFixa` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ConjugePage` be split into smaller, more focused modules?**
  _Cohesion score 0.05152394775036284 - nodes in this community are weakly interconnected._
- **Should `RuralPage` be split into smaller, more focused modules?**
  _Cohesion score 0.0425531914893617 - nodes in this community are weakly interconnected._
- **Should `DividasPage` be split into smaller, more focused modules?**
  _Cohesion score 0.050505050505050504 - nodes in this community are weakly interconnected._