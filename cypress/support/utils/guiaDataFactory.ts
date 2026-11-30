// cypress/support/utils/guiaDataFactory.ts

export interface TipoOperacaoDef {
  id: number;
  descricao: string;
  idNatureza: number;
  naturezaDescricao: 'Causa Mortis' | 'Doação';
}

export const TODAS_OPERACOES: TipoOperacaoDef[] = [
  // Causa Mortis (idNatureza = 1)
  { id: 1, descricao: 'Ordinário', idNatureza: 1, naturezaDescricao: 'Causa Mortis' },
  { id: 2, descricao: 'Arrolamento', idNatureza: 1, naturezaDescricao: 'Causa Mortis' },
  { id: 3, descricao: 'Extrajudicial', idNatureza: 1, naturezaDescricao: 'Causa Mortis' },
  { id: 4, descricao: 'Alvará Judicial', idNatureza: 1, naturezaDescricao: 'Causa Mortis' },

  // Doação (idNatureza = 2)
  { id: 5, descricao: 'Simples', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 6, descricao: 'Cessão De Direitos', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 7, descricao: 'Renúncia De Herança', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 8, descricao: 'Instituição De Usufruto', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 9, descricao: 'Extinção De Usufruto', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 10, descricao: 'Renúncia De Usufruto', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 11, descricao: 'Desigualdade De Partilha', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 12, descricao: 'Separação Judicial', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 13, descricao: 'Com Reserva De Usufruto', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 14, descricao: 'Nua Propriedade', idNatureza: 2, naturezaDescricao: 'Doação' },
  { id: 15, descricao: 'Separação Extrajudicial', idNatureza: 2, naturezaDescricao: 'Doação' },
];

/**
 * Gera um CPF matematicamente válido para testes
 */
export function gerarCpfAleatorio(): string {
  const n = (count: number) => Array.from({ length: count }, () => Math.floor(Math.random() * 9));
  const [n1, n2, n3, n4, n5, n6, n7, n8, n9] = n(9);

  let d1 = n9 * 2 + n8 * 3 + n7 * 4 + n6 * 5 + n5 * 6 + n4 * 7 + n3 * 8 + n2 * 9 + n1 * 10;
  d1 = 11 - (d1 % 11);
  if (d1 >= 10) d1 = 0;

  let d2 = d1 * 2 + n9 * 3 + n8 * 4 + n7 * 5 + n6 * 6 + n5 * 7 + n4 * 8 + n3 * 9 + n2 * 10 + n1 * 11;
  d2 = 11 - (d2 % 11);
  if (d2 >= 10) d2 = 0;

  return `${n1}${n2}${n3}${n4}${n5}${n6}${n7}${n8}${n9}${d1}${d2}`;
}

/**
 * Cria o payload JSON padrão com dados randômicos para qualquer tipo e natureza de guia
 */
export function gerarPayloadJsonPadraoGuia(operacao: TipoOperacaoDef) {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const cpfDeclarante = gerarCpfAleatorio();

  return {
    rascunho: false,
    naturezaOperacao: operacao.idNatureza,
    tipoOperacao: operacao.id,
    loginUsuarioCriacao: 'ealmeida',
    situacaoAtributos: {
      usuarioEntrada: 'ealmeida',
    },
    detalhes: {
      declarante: {
        tipoPessoa: 1,
        nome: `DECLARANTE TESTE ${operacao.descricao.toUpperCase()} ${randomSuffix}`,
        cpfCnpj: cpfDeclarante,
        email: `declarante_${randomSuffix}@teste.com`,
        telefone: '67999991234',
        cep: '79002070',
        endereco: 'Rua 14 de Julho',
        numero: `${randomSuffix}`,
        bairro: 'Centro',
        municipio: 'Campo Grande',
        uf: 'MS',
      },
      dadosGerais: {
        cartorio: '1º Ofício de Notas de Campo Grande',
        ufTramitacao: 'MS',
        numeroDoProcessoOuIdentificacaoDoCartorio: `080${randomSuffix}20268120001`,
        jaOcorreuDoacao: false,
        jaNomeadoInventariante: false,
      },
    },
  };
}

/**
 * Cria uma guia no backend via API POST /itcd/v1/guias
 */
export function criarGuiaViaApi(operacao: TipoOperacaoDef): Cypress.Chainable<any> {
  const payload = gerarPayloadJsonPadraoGuia(operacao);
  const apiBase = Cypress.config('baseUrl') || 'https://hom.itcd.sefaz.ms.gov.br';
  console.log(apiBase);
  

  return cy.request({
    method: 'POST',
    url: `${apiBase}/itcd/v1/guias`,
    body: payload,
    headers: {
      'Content-Type': 'application/json',
    },
    failOnStatusCode: false,
  }).then((res) => {
    expect(res.status).to.be.oneOf([200, 201]);
    const guiaId = res.body?.data?.id;
    cy.log(`Guia criada com sucesso: ID=${guiaId}, Natureza=${operacao.naturezaDescricao}, Tipo=${operacao.descricao}`);
    return cy.wrap({ ...res.body, guiaId, operacao });
  });
}

/**
 * Cria todas as 15 guias (uma para cada tipo e natureza de operação)
 */
export function criarGuiasParaTodosTiposENaturezas(): Cypress.Chainable<any[]> {
  const resultados: any[] = [];
  cy.log(`Iniciando criação de guias para ${TODAS_OPERACOES.length} tipos de operação...`);

  TODAS_OPERACOES.forEach((op) => {
    criarGuiaViaApi(op).then((res) => {
      resultados.push(res);
    });
  });

  return cy.wrap(resultados);
}

