// cypress/support/pageobjects/distribuicao/pendentesDistribuicaoPage.ts
import { pendentesDistribuicaoElements as el } from '../../elements/distribuicao/pendentesDistribuicaoElements';

export class PendentesDistribuicaoPage {
  /**
   * Navega diretamente para a tela de Pendentes de Distribuição garantindo fiscais disponíveis
   */
  navegarParaPendentesDistribuicao(): this {
    cy.intercept('GET', '**/Efazenda/ficaisEfazenda*', {
      statusCode: 200,
      body: {
        data: [
          { usuarioFiscal: 'acsilva', nomeFiscal: 'Arthur Cabral da Silva' },
          { usuarioFiscal: 'dcolussi', nomeFiscal: 'DOUGLAS COLUSSI' },
          { usuarioFiscal: 'dpalacios', nomeFiscal: 'DIEGO MARCIAL TORALES PALACIOS' },
        ],
        success: true,
      },
    }).as('getFiscais');

    cy.visit(el.urlPendentesDistribuicao);
    this.validarTelaCarregada();
    return this;
  }

  /**
   * Valida se a listagem e os elementos estruturais foram renderizados
   */
  validarTelaCarregada(): this {
    cy.get(el.loadingSpinner, { timeout: 30000 }).should('not.exist');
    cy.get(el.tituloPagina, { timeout: 20000 }).should('be.visible');
    cy.get(el.tabelaDeclaracoes, { timeout: 20000 }).should('be.visible');
    return this;
  }

  /**
   * Valida a exibição do alerta de que nenhuma declaração foi selecionada
   */
  validarAlertaSelecaoPendente(): this {
    cy.get(el.alertaSelecaoWarning, { timeout: 10000 }).should('be.visible');
    return this;
  }

  /**
   * Valida que o alerta de aviso de seleção não está mais presente
   */
  validarAlertaSelecaoOculto(): this {
    cy.get(el.alertaSelecaoWarning).should('not.exist');
    return this;
  }

  /**
   * Valida o estado de visibilidade do formulário de seleção de avaliador
   */
  validarFormularioAvaliadorVisivel(visivel: boolean): this {
    if (visivel) {
      cy.get(el.formSelecaoAvaliador).should('be.visible');
    } else {
      cy.get(el.formSelecaoAvaliador).should('not.be.visible');
    }
    return this;
  }

  /**
   * Seleciona a primeira declaração distribuível (com checkbox habilitado)
   */
  selecionarPrimeiraDeclaracaoDistribuivel(): this {
    cy.get(el.linhasDeclaracoes)
      .find('input[type="checkbox"]:not(:disabled)')
      .first()
      .scrollIntoView()
      .check({ force: true });
    return this;
  }

  /**
   * Desmarca a primeira declaração que estiver selecionada
   */
  desmarcarPrimeiraDeclaracaoSelecionada(): this {
    cy.get(el.linhasDeclaracoes)
      .find('input[type="checkbox"]:checked')
      .first()
      .uncheck({ force: true });
    return this;
  }

  /**
   * Clica no checkbox do cabeçalho da tabela para marcar ou desmarcar todas
   */
  clicarSelecionarTodas(): this {
    cy.get(el.checkboxMarcarTodas).scrollIntoView().click({ force: true });
    return this;
  }

  /**
   * Valida se todos os checkboxes habilitados estão marcados
   */
  validarTodasDeclaracoesMarcadas(): this {
    cy.get(el.linhasDeclaracoes)
      .find('input[type="checkbox"]:not(:disabled)')
      .each(($chk) => {
        expect($chk).to.be.checked;
      });
    return this;
  }

  /**
   * Valida se todos os checkboxes da tabela estão desmarcados
   */
  validarTodasDeclaracoesDesmarcadas(): this {
    cy.get(el.linhasDeclaracoes)
      .find('input[type="checkbox"]')
      .each(($chk) => {
        expect($chk).not.to.be.checked;
      });
    return this;
  }

  /**
   * Clica no botão Cancelar do formulário de avaliador
   */
  clicarCancelar(): this {
    cy.get(el.btnCancelarDistribuicao).first().should('be.visible').click({ force: true });
    return this;
  }

  /**
   * Tenta distribuir sem selecionar um avaliador e valida o erro
   */
  validarObrigatoriedadeAvaliador(): this {
    cy.get(el.selectAvaliador).first().should('be.visible');
    cy.get(el.btnDistribuir).first().should('be.visible').click({ force: true });
    cy.get(el.helpBlockErroAvaliador, { timeout: 10000 }).should('be.visible');
    return this;
  }

  /**
   * Seleciona um avaliador no combo de fiscais
   * @param fiscalNome Nome opcional do fiscal; se omitido, seleciona a primeira opção disponível
   */
  selecionarAvaliador(fiscalNome?: string): this {
    cy.get(el.selectAvaliador).first().should('be.visible');
    if (fiscalNome) {
      cy.get(el.selectAvaliador).first().select(fiscalNome, { force: true });
    } else {
      cy.get(`${el.formSelecaoAvaliador} select[name="fiscais"] option`).then(($opts) => {
        const optionValida = $opts.filter((_, o) => !!o.textContent && !o.textContent.includes('Selecione')).first();
        if (optionValida.length > 0) {
          cy.get(el.selectAvaliador).first().select(optionValida.text().trim(), { force: true });
        }
      });
    }
    return this;
  }

  /**
   * Clica no botão Distribuir e valida a chamada ao backend
   */
  executarDistribuicao(): this {
    cy.intercept('POST', '**/GuiaAvaliador/inserirLista*').as('postInserirAvaliadores');
    cy.get(el.btnDistribuir).first().should('be.visible').and('not.be.disabled').click({ force: true });
    return this;
  }

  /**
   * Valida a mensagem de sucesso da distribuição
   */
  validarSucessoDistribuicao(mensagemEsperada = 'Avaliador(es) inserido(s) com sucesso!'): this {
    cy.wait('@postInserirAvaliadores', { timeout: 30000 }).then((interception) => {
      expect(interception.response?.statusCode).to.be.oneOf([200, 201, 204]);
    });
    cy.get('body').then(($body) => {
      if ($body.find(el.alertaSucesso).length > 0) {
        cy.wrap($body).find(el.alertaSucesso).should('contain', mensagemEsperada);
      }
    });
    return this;
  }

  /**
   * Altera a quantidade de itens exibidos por página
   */
  selecionarItensPorPagina(quantidade: number): this {
    cy.get(el.selectItensPorPagina).should('be.visible').select(`${quantidade}`, { force: true });
    cy.get(el.loadingSpinner).should('not.exist');
    return this;
  }

  /**
   * Valida os controles de paginação
   */
  validarPaginacaoVisivel(): this {
    cy.get(el.containerPaginacao).should('be.visible');
    return this;
  }

  /**
   * Clica no ícone de visualização da primeira declaração e valida a navegação
   */
  visualizarPrimeiraDeclaracao(): this {
    cy.get(el.linhasDeclaracoes)
      .first()
      .find(el.btnVisualizarGuia)
      .should('be.visible')
      .click({ force: true });
    cy.url({ timeout: 20000 }).should('include', '/view-guia/');
    return this;
  }

  /**
   * Clica no cabeçalho para ordenar a listagem
   */
  ordenarPor(colunaNome: string): this {
    cy.contains(el.cabecalhosTabela, colunaNome).should('be.visible').click({ force: true });
    return this;
  }
}

export const pendentesDistribuicaoPage = new PendentesDistribuicaoPage();
