// cypress/support/elements/distribuicao/pendentesDistribuicaoElements.ts

export const pendentesDistribuicaoElements = {
  // URLs e Rotas
  urlPendentesDistribuicao: '/#/pendentes-distribuicao',
  
  // Elementos Estruturais
  loadingSpinner: 'app-loading, .page-spinner-bar, .loading-message',
  tituloPagina: '.portlet-title .caption:contains("Listagem de declarações pendentes de distribuição")',
  menuPendentesDistribuicao: 'a[routerLink="/pendentes-distribuicao"], span:contains("Pendentes de Distribuição")',

  // Avisos e Alertas
  alertaSelecaoWarning: '.alert.alert-warning:contains("Atenção! É necessário selecionar 1 ou mais declarações")',
  alertaSucesso: '.app-alert, .app-alerts, ngx-alerts, div.alert-success',

  // Painel / Formulário de Seleção de Avaliador
  formSelecaoAvaliador: '#selecaoAvaliador',
  selectAvaliador: '#selecaoAvaliador select[name="fiscais"], #selecaoAvaliador select[formControlName="avaliador"]',
  optionsAvaliador: '#selecaoAvaliador select[name="fiscais"] option',
  helpBlockErroAvaliador: '#selecaoAvaliador .help-block:contains("Campo obrigatório.")',
  btnCancelarDistribuicao: '#selecaoAvaliador button:contains("Cancelar")',
  btnDistribuir: '#selecaoAvaliador button:contains("Distribuir")',

  // Paginação e Filtros
  selectItensPorPagina: 'select.input-sm.input-inline',
  containerPaginacao: '#sample_1_paginate, ul.pagination',
  btnPaginaAnterior: '#sample_1_paginate li.prev a, ul.pagination li.prev a',
  btnPaginaProxima: '#sample_1_paginate li.next a, ul.pagination li.next a',
  itensPaginacao: '#sample_1_paginate li:not(.prev):not(.next) a, ul.pagination li:not(.prev):not(.next) a',

  // Tabela de Declarações Pendentes
  tabelaDeclaracoes: '#sample_editable_1',
  checkboxMarcarTodas: 'thead input[type="checkbox"]',
  cabecalhosTabela: 'thead th',
  linhasDeclaracoes: 'tbody tr.text-center-row',
  linhaVazia: 'tbody tr:contains("Nenhuma declaração pendente encontrada")',
  checkboxLinha: 'input[type="checkbox"]',
  colunaNumeroDeclaracao: 'td:nth-child(2)',
  colunaNatureza: 'td:nth-child(3)',
  colunaTipo: 'td:nth-child(4)',
  colunaStatus: 'td:nth-child(5)',
  colunaDataMov: 'td:nth-child(6)',
  colunaPrazo: 'td:nth-child(7)',
  colunaAcoes: 'td:nth-child(8)',
  btnVisualizarGuia: 'a[title="Abrir item"], a[routerLink*="/view-guia/"]',
} as const;

