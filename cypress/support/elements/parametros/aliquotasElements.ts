// cypress/support/elements/parametros/aliquotasElements.ts
export const aliquotasElements = {
  // Cabeçalho e estrutura geral da página
  tituloPagina: 'span.caption-subject:contains("Regra Alíquota")',
  seletorItensPorPagina: 'select.input-inline',
  loadingGeral: 'app-loading',
  loadingTabela: 'app-loading-tabela',

  // Seção 1: Alíquota Progressiva
  progressiva: {
    secaoTitulo: 'h4:contains("ALÍQUOTA PROGRESSIVA")',
    botaoAdicionarRegra: 'div.row:has(h4:contains("ALÍQUOTA PROGRESSIVA")) button:contains("Adicionar Regra")',
    tbodyInlineCadastro: 'tbody[formgroupname="formularioAdicaoProgressiva"]',
    inputDtInicio: 'tbody[formgroupname="formularioAdicaoProgressiva"] input[formcontrolname="dtInicio"]',
    inputDtFim: 'tbody[formgroupname="formularioAdicaoProgressiva"] input[formcontrolname="dtFim"]',
    inputDispositivo: 'tbody[formgroupname="formularioAdicaoProgressiva"] input[formcontrolname="dispositivo"]',
    selectUnidade: 'tbody[formgroupname="formularioAdicaoProgressiva"] select[formcontrolname="unidade"]',
    inputFaixaInicial: 'tbody[formgroupname="formularioAdicaoProgressiva"] input[formcontrolname="faixaInicial"]',
    inputFaixaFinal: 'tbody[formgroupname="formularioAdicaoProgressiva"] input[formcontrolname="faixaFinal"]',
    inputAliquota: 'tbody[formgroupname="formularioAdicaoProgressiva"] input[formcontrolname="aliquota"]',
    selectNatureza: 'tbody[formgroupname="formularioAdicaoProgressiva"] select[formcontrolname="natureza"]',
    botaoConfirmar: 'tbody[formgroupname="formularioAdicaoProgressiva"] a[title="Confirmar cadastro"]',
    botaoCancelar: 'tbody[formgroupname="formularioAdicaoProgressiva"] a[title="Cancelar cadastro"]',

    // Tabela de registros cadastrados
    tbodyLista: 'tbody[formarrayname="aliquotasProgressivas"]',
    linhasTabela: 'tbody[formarrayname="aliquotasProgressivas"] tr[role="row"]:not(:contains("Nenhuma regra"))',
    primeiraLinha: 'tbody[formarrayname="aliquotasProgressivas"] tr[role="row"]:not(:contains("Nenhuma regra")):first',
    botaoEditar: 'tbody[formarrayname="aliquotasProgressivas"] a[title="Editar Regra"]',
    botaoExcluir: 'tbody[formarrayname="aliquotasProgressivas"] a[title="Excluir Regra"]',
    botaoSalvarEdicao: 'tbody[formarrayname="aliquotasProgressivas"] a[title="Salvar Regra"]',
    botaoCancelarEdicao: 'tbody[formarrayname="aliquotasProgressivas"] a[title="Cancelar edição"]',
    badgeApenasVisualizacao: 'tbody[formarrayname="aliquotasProgressivas"] span.badge-info',
    msgTabelaVazia: 'tbody[formarrayname="aliquotasProgressivas"] td:contains("Nenhuma regra progressiva foi inserida.")',
  },

  // Seção 2: Alíquota Fixa
  fixa: {
    secaoTitulo: 'h4:contains("ALÍQUOTA FIXA")',
    botaoAdicionarRegra: 'div.row:has(h4:contains("ALÍQUOTA FIXA")) button:contains("Adicionar Regra")',
    tbodyInlineCadastro: 'tbody[formgroupname="formularioAdicaoFixa"]',
    inputDtInicio: 'tbody[formgroupname="formularioAdicaoFixa"] input[formcontrolname="dtInicio"]',
    inputDtFim: 'tbody[formgroupname="formularioAdicaoFixa"] input[formcontrolname="dtFim"]',
    inputDispositivo: 'tbody[formgroupname="formularioAdicaoFixa"] input[formcontrolname="dispositivo"]',
    inputAliquota: 'tbody[formgroupname="formularioAdicaoFixa"] input[formcontrolname="aliquota"]',
    selectNatureza: 'tbody[formgroupname="formularioAdicaoFixa"] select[formcontrolname="natureza"]',
    botaoConfirmar: 'tbody[formgroupname="formularioAdicaoFixa"] a[title="Confirmar cadastro"]',
    botaoCancelar: 'tbody[formgroupname="formularioAdicaoFixa"] a[title="Cancelar cadastro"]',

    // Tabela de registros fixos
    tbodyLista: 'tbody[formarrayname="aliquotasFixas"]',
    linhasTabela: 'tbody[formarrayname="aliquotasFixas"] tr[role="row"]:not(:contains("Nenhuma regra"))',
    primeiraLinha: 'tbody[formarrayname="aliquotasFixas"] tr[role="row"]:not(:contains("Nenhuma regra")):first',
    botaoEditar: 'tbody[formarrayname="aliquotasFixas"] a[title="Editar Regra"]',
    botaoExcluir: 'tbody[formarrayname="aliquotasFixas"] a[title="Excluir Regra"]',
    botaoSalvarEdicao: 'tbody[formarrayname="aliquotasFixas"] a[title="Salvar Regra"]',
    botaoCancelarEdicao: 'tbody[formarrayname="aliquotasFixas"] a[title="Cancelar edição"]',
    badgeApenasVisualizacao: 'tbody[formarrayname="aliquotasFixas"] span.badge-info',
    msgTabelaVazia: 'tbody[formarrayname="aliquotasFixas"] td:contains("Nenhuma regra fixa foi inserida.")',
  },

  // Modal de Fundamentação (Edição e Exclusão)
  modalFundamento: {
    container: '#fundamento-edicao',
    titulo: '#fundamento-edicao .modal-fundamento-titulo',
    instrucao: '#fundamento-edicao .modal-fundamento-instrucao',
    textareaFundamento: '#fundamento-edicao textarea.modal-fundamento-textarea',
    botaoEnviar: '#fundamento-edicao button.btn-fundamento-enviar',
    botaoFechar: '#fundamento-edicao button.modal-fundamento-close',
    msgErroObrigatorio: '#fundamento-edicao .help-block:contains("Campo obrigatório.")',
  },

  // Alertas globais (ngx-alerts) e mensagens em campo
  feedback: {
    alertContainer: 'ngx-alerts',
    alertSucesso: 'ngx-alerts',
    alertErro: 'ngx-alerts',
    alertAviso: 'ngx-alerts',
    campoErroAjuda: '.help-block',
  },
} as const;
