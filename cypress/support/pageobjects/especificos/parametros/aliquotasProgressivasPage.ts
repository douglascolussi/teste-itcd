// cypress/support/pageobjects/especificos/parametros/aliquotasProgressivasPage.ts
import { AliquotasPage } from '../../base/parametros/aliquotasPage';
import { aliquotasElements as E } from '../../../elements/parametros/aliquotasElements';

export interface DadosAliquotaProgressiva {
  dtInicio?: string;
  dtFim?: string;
  dispositivo?: string;
  unidade?: string;
  faixaInicial?: string;
  faixaFinal?: string;
  aliquota?: string;
  natureza?: string;
}

export class AliquotasProgressivasPage extends AliquotasPage {
  /**
   * Aciona o botão de adicionar regra na seção progressiva
   */
  clicarAdicionarRegraProgressiva(): this {
    cy.get(E.progressiva.botaoAdicionarRegra).click({ scrollBehavior: 'center', force: true });
    cy.get(E.progressiva.tbodyInlineCadastro).should('be.visible');
    return this;
  }

  /**
   * Preenche os campos do formulário inline da alíquota progressiva
   */
  preencherFormularioProgressivo(dados: DadosAliquotaProgressiva): this {
    if (dados.dtInicio) {
      cy.get(E.progressiva.inputDtInicio).clear({ scrollBehavior: 'center', force: true }).type(dados.dtInicio, { scrollBehavior: 'center', force: true });
    }
    if (dados.dtFim) {
      cy.get(E.progressiva.inputDtFim).clear({ scrollBehavior: 'center', force: true }).type(dados.dtFim, { scrollBehavior: 'center', force: true });
    }
    if (dados.dispositivo) {
      cy.get(E.progressiva.inputDispositivo).clear({ scrollBehavior: 'center', force: true }).type(dados.dispositivo, { scrollBehavior: 'center', force: true });
    }
    if (dados.unidade) {
      const valorUnidade = dados.unidade.toUpperCase().includes('UFERMS') ? 'UFERMS' : 'REAL';
      cy.get(E.progressiva.selectUnidade).select(valorUnidade, { force: true });
    }
    if (dados.faixaInicial !== undefined && dados.faixaInicial !== null && dados.faixaInicial !== '') {
      cy.get(E.progressiva.inputFaixaInicial).clear({ scrollBehavior: 'center', force: true }).type(dados.faixaInicial, { scrollBehavior: 'center', force: true });
    }
    if (dados.faixaFinal !== undefined && dados.faixaFinal !== null && dados.faixaFinal !== '') {
      cy.get(E.progressiva.inputFaixaFinal).clear({ scrollBehavior: 'center', force: true }).type(dados.faixaFinal, { scrollBehavior: 'center', force: true });
    }
    if (dados.aliquota) {
      cy.get(E.progressiva.inputAliquota).clear({ scrollBehavior: 'center', force: true }).type(dados.aliquota, { scrollBehavior: 'center', force: true });
    }
    if (dados.natureza) {
      const valorSelect = dados.natureza.toLowerCase().includes('mortis') ? 'CAUSA_MORTIS' : 'DOACAO';
      cy.get(E.progressiva.selectNatureza).select(valorSelect, { force: true });
    }
    return this;
  }

  /**
   * Submete a confirmação da alíquota progressiva
   */
  confirmarCadastroProgressiva(): this {
    cy.get(E.progressiva.botaoConfirmar).click({ scrollBehavior: 'center', force: true });
    return this;
  }

  /**
   * Cancela a persistência da alíquota progressiva inline
   */
  cancelarCadastroProgressiva(): this {
    cy.get(E.progressiva.botaoCancelar).click({ scrollBehavior: 'center', force: true });
    cy.get(E.progressiva.tbodyInlineCadastro).find('tr').should('not.exist');
    return this;
  }

  /**
   * Inicia a edição da primeira regra da tabela progressiva
   */
  editarPrimeiraRegraProgressiva(): this {
    cy.get(E.progressiva.linhasTabela).first().within(() => {
      cy.get('a[title="Editar Regra"]').click({ scrollBehavior: 'center', force: true });
    });
    return this;
  }

  /**
   * Atualiza o percentual da alíquota na linha sob edição e salva
   */
  alterarPercentualESalvar(novoPercentual: string): this {
    cy.get(E.progressiva.linhasTabela).first().within(() => {
      cy.get('input[formcontrolname="aliquota"]').clear({ scrollBehavior: 'center', force: true }).type(novoPercentual, { scrollBehavior: 'center', force: true });
      cy.get('a[title="Salvar Regra"]').click({ scrollBehavior: 'center', force: true });
    });
    return this;
  }

  /**
   * Inicia a exclusão da primeira regra progressiva da tabela
   */
  excluirPrimeiraRegraProgressiva(): this {
    cy.get(E.progressiva.linhasTabela).first().within(() => {
      cy.get('a[title="Excluir Regra"]').click({ scrollBehavior: 'center', force: true });
    });
    return this;
  }

  /**
   * Valida se a tabela progressiva possui linhas cadastradas
   */
  validarRegraExibidaNaTabela(): this {
    cy.get(E.progressiva.linhasTabela, { timeout: 15000 }).should('have.length.at.least', 1);
    return this;
  }
}

export const aliquotasProgressivasPage = new AliquotasProgressivasPage();
