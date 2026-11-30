// cypress/support/steps/distribuicao/pendentesDistribuicaoSteps.ts
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { pendentesDistribuicaoPage } from '../../pageobjects/distribuicao/pendentesDistribuicaoPage';
import { loginPage } from '../../pageobjects/login/loginPage';
import {
  criarGuiasParaTodosTiposENaturezas,
  criarGuiaViaApi,
  TODAS_OPERACOES,
} from '../../utils/guiaDataFactory';

// --- Criação Prévia de Dados (Guias via JSON padrão com dados randômicos) ---

Given('que existem guias cadastradas para todas as naturezas e tipos de operação utilizando JSON padrão com dados aleatórios', () => {
  criarGuiasParaTodosTiposENaturezas();
});

Given('que possuo uma guia cadastrada do tipo {string} de {string} criada via JSON padrão com dados aleatórios', (tipo: string, natureza: string) => {
  const op = TODAS_OPERACOES.find(
    (o) => o.descricao.toLowerCase() === tipo.toLowerCase() && o.naturezaDescricao.toLowerCase() === natureza.toLowerCase()
  );
  if (!op) {
    throw new Error(`Operação não encontrada no catálogo para Natureza='${natureza}' e Tipo='${tipo}'`);
  }
  criarGuiaViaApi(op);
});

// --- Navegação e Autenticação ---

Given('que acesso o sistema com perfil gerencial para distribuição', () => {
  loginPage.acessarSistemaPorPerfil('Gerencial', '02177959195');
  loginPage.validarAcessoConcluido();
});

Given('navego para a página de Pendentes de Distribuição', () => {
  pendentesDistribuicaoPage.navegarParaPendentesDistribuicao();
});

When('navego para a página de Pendentes de Distribuição', () => {
  pendentesDistribuicaoPage.navegarParaPendentesDistribuicao();
});

Then('devo visualizar a listagem de declarações pendentes de distribuição', () => {
  pendentesDistribuicaoPage.validarTelaCarregada();
});

// --- Alertas e Exibição de Formulário ---

Then('devo visualizar o alerta informando que é necessário selecionar uma ou mais declarações', () => {
  pendentesDistribuicaoPage.validarAlertaSelecaoPendente();
});

Then('o formulário de seleção de avaliador deve estar oculto', () => {
  pendentesDistribuicaoPage.validarFormularioAvaliadorVisivel(false);
});

When('seleciono a primeira declaração disponível para distribuição', () => {
  pendentesDistribuicaoPage.selecionarPrimeiraDeclaracaoDistribuivel();
});

Then('o alerta de necessidade de seleção não deve mais ser exibido', () => {
  pendentesDistribuicaoPage.validarAlertaSelecaoOculto();
});

Then('o formulário de seleção de avaliador deve ser exibido', () => {
  pendentesDistribuicaoPage.validarFormularioAvaliadorVisivel(true);
});

When('clico no botão Cancelar da distribuição', () => {
  pendentesDistribuicaoPage.clicarCancelar();
});

Then('o formulário de seleção de avaliador deve ser ocultado', () => {
  pendentesDistribuicaoPage.validarFormularioAvaliadorVisivel(false);
});

// --- Validação de Formulário e Distribuição ---

When('tento distribuir sem selecionar um avaliador', () => {
  pendentesDistribuicaoPage.validarObrigatoriedadeAvaliador();
});

Then('devo visualizar a mensagem de campo obrigatório para o avaliador', () => {
  cy.contains('Campo obrigatório.').should('be.visible');
});

When('seleciono um avaliador fiscal disponível', () => {
  pendentesDistribuicaoPage.selecionarAvaliador();
});

When('clico em distribuir as declarações selecionadas', () => {
  pendentesDistribuicaoPage.executarDistribuicao();
});

Then('devo visualizar a mensagem de sucesso da distribuição {string}', (mensagem: string) => {
  pendentesDistribuicaoPage.validarSucessoDistribuicao(mensagem);
});

// --- Seleção de Todas as Guias ---

When('clico para selecionar todas as declarações pendentes', () => {
  pendentesDistribuicaoPage.clicarSelecionarTodas();
});

Then('todas as declarações distribuíveis devem estar marcadas', () => {
  pendentesDistribuicaoPage.validarTodasDeclaracoesMarcadas();
});

When('clico novamente para desmarcar todas as declarações', () => {
  pendentesDistribuicaoPage.clicarSelecionarTodas();
});

Then('nenhuma declaração deve estar marcada', () => {
  pendentesDistribuicaoPage.validarTodasDeclaracoesDesmarcadas();
});

// --- Paginação e Itens por Página ---

When('altero a quantidade de itens por página para {int}', (quantidade: number) => {
  pendentesDistribuicaoPage.selecionarItensPorPagina(quantidade);
});

Then('os controles de paginação devem estar visíveis', () => {
  pendentesDistribuicaoPage.validarPaginacaoVisivel();
});

// --- Visualização da Declaração ---

When('clico para visualizar os detalhes da primeira declaração da lista', () => {
  pendentesDistribuicaoPage.visualizarPrimeiraDeclaracao();
});

Then('devo ser redirecionado para a tela de visualização da guia', () => {
  cy.url().should('include', '/view-guia/');
});

When('ordeno a tabela pela coluna {string}', (coluna: string) => {
  pendentesDistribuicaoPage.ordenarPor(coluna);
});

