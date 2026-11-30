// cypress/support/pageobjects/base/parametros/aliquotasPage.ts
import { aliquotasElements as E } from '../../../elements/parametros/aliquotasElements';

export interface DadosAliquotaFixa {
  dtInicio?: string;
  dtFim?: string;
  dispositivo?: string;
  aliquota?: string;
  natureza?: string;
}

export class AliquotasPage {
  /**
   * Navega diretamente para a rota de Alíquotas e aguarda o carregamento dos dados
   */
  visitarTela(): this {
    cy.visit('/#/menu/regra-aliquota');
    cy.get(E.tituloPagina, { timeout: 20000 }).should('be.visible');
    cy.get(E.loadingGeral, { timeout: 20000 }).should('not.exist');
    cy.get(E.loadingTabela, { timeout: 20000 }).should('not.exist');
    return this;
  }

  /**
   * Configura intercepts para operações de escrita (evita poluir/alterar dados reais do banco de dev)
   */
  configurarInterceptsCrud(): this {
    cy.intercept('POST', '**/aliquota/adicionar', {
      statusCode: 200,
      body: { success: true, data: {} },
    }).as('adicionarAliquota');

    cy.intercept('PUT', '**/aliquota/alterarAliquota/*', {
      statusCode: 200,
      body: { success: true, data: {} },
    }).as('alterarAliquota');

    cy.intercept('PUT', '**/aliquota/excluirAliquota/*', {
      statusCode: 200,
      body: { success: true, data: {} },
    }).as('excluirAliquota');

    return this;
  }

  /**
   * Valida se os blocos principais da tela estão renderizados
   */
  validarTelaCarregada(): this {
    cy.get(E.tituloPagina).should('be.visible');
    cy.get(E.progressiva.secaoTitulo).should('be.visible');
    cy.get(E.fixa.secaoTitulo).should('be.visible');
    return this;
  }

  // =========================================================================
  // GESTÃO DO MODAL DE FUNDAMENTO (JUSTIFICATIVA)
  // =========================================================================

  validarModalFundamentoAberto(tituloEsperado: string = 'FUNDAMENTO', instrucaoEsperada?: string): this {
    cy.get(E.modalFundamento.container, { timeout: 10000 }).should('be.visible');
    cy.get(E.modalFundamento.titulo).should('contain.text', tituloEsperado);
    if (instrucaoEsperada) {
      cy.get(E.modalFundamento.instrucao).should('contain.text', instrucaoEsperada);
    }
    return this;
  }

  preencherFundamentoEEnviar(justificativa: string): this {
    if (justificativa && justificativa.trim()) {
      cy.get(E.modalFundamento.textareaFundamento).clear().type(justificativa);
    }
    cy.get(E.modalFundamento.botaoEnviar).click();
    return this;
  }

  cancelarModalFundamento(): this {
    cy.get(E.modalFundamento.botaoFechar).click();
    cy.get(E.modalFundamento.container).should('not.be.visible');
    return this;
  }

  validarErroModalFundamento(mensagemEsperada: string = 'Campo obrigatório.'): this {
    cy.get(E.modalFundamento.msgErroObrigatorio).should('be.visible').and('contain.text', mensagemEsperada);
    return this;
  }

  // =========================================================================
  // SEÇÃO ALÍQUOTA FIXA
  // =========================================================================

  clicarAdicionarRegraFixa(): this {
    cy.get(E.fixa.botaoAdicionarRegra).click({ scrollBehavior: 'center', force: true });
    cy.get(E.fixa.tbodyInlineCadastro).should('be.visible');
    return this;
  }

  preencherFormularioFixa(dados: DadosAliquotaFixa): this {
    if (dados.dtInicio) {
      cy.get(E.fixa.inputDtInicio).clear({ scrollBehavior: 'center', force: true }).type(dados.dtInicio, { scrollBehavior: 'center', force: true });
    }
    if (dados.dtFim) {
      cy.get(E.fixa.inputDtFim).clear({ scrollBehavior: 'center', force: true }).type(dados.dtFim, { scrollBehavior: 'center', force: true });
    }
    if (dados.dispositivo) {
      cy.get(E.fixa.inputDispositivo).clear({ scrollBehavior: 'center', force: true }).type(dados.dispositivo, { scrollBehavior: 'center', force: true });
    }
    if (dados.aliquota) {
      cy.get(E.fixa.inputAliquota).clear({ scrollBehavior: 'center', force: true }).type(dados.aliquota, { scrollBehavior: 'center', force: true });
    }
    if (dados.natureza) {
      const valorSelect = dados.natureza.toLowerCase().includes('mortis') ? 'CAUSA_MORTIS' : 'DOACAO';
      cy.get(E.fixa.selectNatureza).select(valorSelect, { force: true });
    }
    return this;
  }

  confirmarCadastroFixa(): this {
    cy.get(E.fixa.botaoConfirmar).click({ scrollBehavior: 'center', force: true });
    return this;
  }

  cancelarCadastroFixa(): this {
    cy.get(E.fixa.botaoCancelar).click({ scrollBehavior: 'center', force: true });
    cy.get(E.fixa.tbodyInlineCadastro).find('tr').should('not.exist');
    return this;
  }

  editarPrimeiraRegraFixa(novoDispositivo?: string): this {
    cy.get(E.fixa.linhasTabela).first().within(() => {
      cy.get('a[title="Editar Regra"]').click({ scrollBehavior: 'center', force: true });
    });
    return this;
  }

  salvarEdicaoFixa(): this {
    cy.get(E.fixa.linhasTabela).first().within(() => {
      cy.get('a[title="Salvar Regra"]').click({ scrollBehavior: 'center', force: true });
    });
    return this;
  }

  excluirPrimeiraRegraFixa(): this {
    cy.get(E.fixa.linhasTabela).first().within(() => {
      cy.get('a[title="Excluir Regra"]').click({ scrollBehavior: 'center', force: true });
    });
    return this;
  }

  // =========================================================================
  // ASSERTIVAS DE FEEDBACK E SEGURANÇA
  // =========================================================================

  validarAlertaSucesso(mensagemEsperada: string): this {
    cy.get(E.feedback.alertSucesso, { timeout: 15000 }).should('contain.text', mensagemEsperada);
    return this;
  }

  validarAlertaErro(mensagemEsperada: string): this {
    cy.get(E.feedback.alertErro, { timeout: 15000 }).should('contain.text', mensagemEsperada);
    return this;
  }

  validarAlertaAviso(mensagemEsperada: string): this {
    cy.get(E.feedback.alertAviso, { timeout: 15000 }).should('contain.text', mensagemEsperada);
    return this;
  }

  validarMensagemAjudaCampo(mensagemEsperada: string): this {
    cy.get(E.feedback.campoErroAjuda).should('be.visible').and('contain.text', mensagemEsperada);
    return this;
  }

  validarBotoesAdicionarOcultos(): this {
    cy.get(E.progressiva.botaoAdicionarRegra).should('not.exist');
    cy.get(E.fixa.botaoAdicionarRegra).should('not.exist');
    return this;
  }

  validarAcoesTabelaOcultasOuDesabilitadas(): this {
    cy.get('body').then(($body) => {
      if ($body.find(E.progressiva.badgeApenasVisualizacao).length > 0) {
        cy.get(E.progressiva.badgeApenasVisualizacao).first().should('be.visible');
      }
      if ($body.find(E.fixa.badgeApenasVisualizacao).length > 0) {
        cy.get(E.fixa.badgeApenasVisualizacao).first().should('be.visible');
      }
    });
    return this;
  }
}

export const aliquotasPage = new AliquotasPage();
