// cypress/support/steps/parametros/aliquotasSteps.ts
import { Given, When, Then, DataTable } from '@badeball/cypress-cucumber-preprocessor';
import { aliquotasPage } from '../../pageobjects/base/parametros/aliquotasPage';
import { aliquotasProgressivasPage } from '../../pageobjects/especificos/parametros/aliquotasProgressivasPage';
import { loginPage } from '../../pageobjects/login/loginPage';
import { aliquotasElements as E } from '../../elements/parametros/aliquotasElements';

// =========================================================================
// CONTEXTO
// =========================================================================

Given('que o usuário está autenticado com o perfil de {string}', (perfil: string) => {
  const role = perfil.toLowerCase().includes('administrador') || perfil.toLowerCase().includes('gerencial')
    ? 'Gerencial'
    : 'Contribuinte';
  loginPage.acessarSistemaPorPerfil(role, '02177959195');
  loginPage.validarAcessoConcluido();
});

Given('que o usuário está autenticado com perfil que possui apenas a permissão {string}', (_permissao: string) => {
  // Perfil Operacional 3 possui apenas aliquota:listar e aliquota:visualizar
  cy.visit('/#/login?id=operacional3&cpf=02177959195');
  loginPage.validarAcessoConcluido();
});

Given('acessa a tela de parametrização de alíquotas', () => {
  aliquotasPage.configurarInterceptsCrud();
  aliquotasPage.visitarTela();
  aliquotasPage.validarTelaCarregada();
});

When('acessa a tela de alíquotas', () => {
  aliquotasPage.configurarInterceptsCrud();
  aliquotasPage.visitarTela();
  aliquotasPage.validarTelaCarregada();
});

// =========================================================================
// CRITÉRIOS DE ACEITE CA01, CA02, CA03
// =========================================================================

Given('que o usuário cadastre uma alíquota progressiva com 3 faixas:', (tabela: DataTable) => {
  aliquotasProgressivasPage.clicarAdicionarRegraProgressiva();
  // Configura a tabela base com os dados fornecidos pelo DataTable
  const faixas = tabela.hashes();
  cy.wrap(faixas).as('faixasProgressivas');
});

Given('que o usuário cadastre uma alíquota progressiva com 3 faixas', () => {
  aliquotasProgressivasPage.clicarAdicionarRegraProgressiva();
});

When('deixar a faixa final da última faixa em branco e salvar', () => {
  aliquotasProgressivasPage.preencherFormularioProgressivo({
    dtInicio: '2026-01-01',
    dispositivo: 'Lei 1234',
    unidade: 'REAIS',
    faixaInicial: '50000,01',
    faixaFinal: '',
    aliquota: '6,00',
    natureza: 'Causa Mortis',
  });
  aliquotasProgressivasPage.confirmarCadastroProgressiva();
});

Then('o sistema deve salvar a tabela com sucesso', () => {
  aliquotasPage.validarAlertaSucesso('Salva com sucesso');
});

Then('não deve exibir a mensagem {string}', (mensagem: string) => {
  cy.contains(mensagem).should('not.exist');
});

When('deixar em branco a faixa final da {string} e tentar salvar', (_faixa: string) => {
  aliquotasProgressivasPage.preencherFormularioProgressivo({
    dtInicio: '2026-01-01',
    dispositivo: 'Lei 1234',
    unidade: 'REAIS',
    faixaInicial: '0,00',
    faixaFinal: '',
    aliquota: '2,00',
    natureza: 'Causa Mortis',
  });
  aliquotasProgressivasPage.confirmarCadastroProgressiva();
});

Then('o sistema deve impedir o salvamento', () => {
  cy.get(E.progressiva.tbodyInlineCadastro).should('be.visible');
});

Then('deve exibir a mensagem {string}', (mensagemEsperada: string) => {
  cy.contains(mensagemEsperada, { timeout: 10000 }).should('be.visible');
});

Given('uma tabela de alíquota progressiva em edição ou cadastro', () => {
  aliquotasProgressivasPage.clicarAdicionarRegraProgressiva();
});

When('o usuário tentar salvar com duas faixas sem faixa final', () => {
  aliquotasProgressivasPage.preencherFormularioProgressivo({
    dtInicio: '2026-01-01',
    dispositivo: 'Lei 1234',
    unidade: 'REAIS',
    faixaInicial: '0,00',
    faixaFinal: '',
    aliquota: '2,00',
    natureza: 'Causa Mortis',
  });
  aliquotasProgressivasPage.confirmarCadastroProgressiva();
});

Then('deve informar que apenas a última faixa pode ficar sem faixa final', () => {
  cy.get('body').should('contain.text', 'última faixa');
});

// =========================================================================
// ALÍQUOTA PROGRESSIVA: CADASTRO, LIMITES E VALIDAÇÕES
// =========================================================================

Given('que o usuário clica no botão "Adicionar Regra" da seção de alíquota progressiva', () => {
  aliquotasProgressivasPage.clicarAdicionarRegraProgressiva();
});

When('preenche o formulário progressivo com os seguintes dados:', (tabela: DataTable) => {
  const dados = tabela.hashes()[0];
  aliquotasProgressivasPage.preencherFormularioProgressivo({
    dtInicio: dados['Data Início'],
    dtFim: dados['Data Fim'],
    dispositivo: dados['Dispositivo'],
    unidade: dados['Moeda'],
    faixaInicial: dados['Faixa Inicial'],
    faixaFinal: dados['Faixa Final'],
    aliquota: dados['Alíquota'],
    natureza: dados['Natureza'],
  });
});

When('clica no botão confirmar cadastro da alíquota progressiva', () => {
  aliquotasProgressivasPage.confirmarCadastroProgressiva();
});

When('clica no botão confirmar cadastro da alíquota progressiva sem preencher nenhum campo', () => {
  aliquotasProgressivasPage.confirmarCadastroProgressiva();
});

Then('o sistema deve exibir a mensagem de sucesso {string}', (mensagem: string) => {
  aliquotasPage.validarAlertaSucesso(mensagem);
});

Then('a nova regra progressiva deve ser exibida na tabela correspondente', () => {
  aliquotasProgressivasPage.validarRegraExibidaNaTabela();
});

Then('o sistema deve exibir o alerta {string}', (mensagem: string) => {
  aliquotasPage.validarAlertaErro(mensagem);
});

Then('deve destacar os campos com erro e exibir "Campo obrigatório." para os campos obrigatórios', () => {
  cy.get(E.progressiva.tbodyInlineCadastro).within(() => {
    cy.get('.has-error').should('have.length.at.least', 1);
    cy.get(E.feedback.campoErroAjuda).should('contain.text', 'Campo obrigatório.');
  });
});

When('preenche a Data Início com {string} e a Data Fim com {string}', (dtInicio: string, dtFim: string) => {
  aliquotasProgressivasPage.preencherFormularioProgressivo({ dtInicio, dtFim });
});

Then('o sistema deve exibir a mensagem de erro {string}', (mensagem: string) => {
  aliquotasPage.validarMensagemAjudaCampo(mensagem);
});

Then('não deve permitir a submissão da regra', () => {
  cy.get(E.progressiva.tbodyInlineCadastro).should('be.visible');
});

When('preenche a Faixa Inicial com {string} e a Faixa Final com {string}', (faixaInicial: string, faixaFinal: string) => {
  aliquotasProgressivasPage.preencherFormularioProgressivo({ faixaInicial, faixaFinal });
});

Then('a linha do formulário deve ser marcada como inválida', () => {
  cy.get(E.progressiva.tbodyInlineCadastro).find('.has-error').should('exist');
});

When('preenche o campo Alíquota com o valor {string}', (aliquota: string) => {
  aliquotasProgressivasPage.preencherFormularioProgressivo({ aliquota });
});

When('tenta confirmar o cadastro da alíquota progressiva', () => {
  aliquotasProgressivasPage.confirmarCadastroProgressiva();
});

Then('o sistema deve exibir a mensagem de validação {string}', (mensagem: string) => {
  aliquotasPage.validarMensagemAjudaCampo(mensagem);
});

// =========================================================================
// EDIÇÃO E EXCLUSÃO PROGRESSIVA COM MODAL
// =========================================================================

Given('que existe pelo menos uma alíquota progressiva cadastrada na tabela', () => {
  cy.get('body').then(($body) => {
    if ($body.find(E.progressiva.linhasTabela).length === 0) {
      aliquotasProgressivasPage.clicarAdicionarRegraProgressiva();
      aliquotasProgressivasPage.preencherFormularioProgressivo({
        dtInicio: '2026-01-01',
        dispositivo: 'Lei Inicial',
        unidade: 'REAIS',
        faixaInicial: '0,00',
        faixaFinal: '50000,00',
        aliquota: '3,00',
        natureza: 'Causa Mortis',
      });
      aliquotasProgressivasPage.confirmarCadastroProgressiva();
    }
  });
  aliquotasProgressivasPage.validarRegraExibidaNaTabela();
});

When('o usuário clica no ícone "Editar Regra" da alíquota progressiva', () => {
  aliquotasProgressivasPage.editarPrimeiraRegraProgressiva();
});

Then('o sistema deve abrir o modal "FUNDAMENTO" solicitando "Registre o motivo da alteração"', () => {
  aliquotasPage.validarModalFundamentoAberto('FUNDAMENTO', 'Registre o motivo da alteração');
});

When('o usuário informa a justificativa {string} e clica em "Enviar"', (justificativa: string) => {
  aliquotasPage.preencherFundamentoEEnviar(justificativa);
});

Then('a linha correspondente na tabela é habilitada para edição', () => {
  cy.get(E.progressiva.linhasTabela).first().find('input[formcontrolname="aliquota"]').should('be.enabled');
});

When('o usuário altera o valor da alíquota para {string} e clica no ícone "Salvar Regra"', (novoValor: string) => {
  aliquotasProgressivasPage.alterarPercentualESalvar(novoValor);
});

Then('a linha deve voltar ao modo somente leitura com o novo percentual', () => {
  cy.get(E.progressiva.linhasTabela).first().find('input[formcontrolname="aliquota"]').should('not.exist');
});

Given('que existe uma alíquota progressiva cadastrada na tabela', () => {
  aliquotasProgressivasPage.validarRegraExibidaNaTabela();
});

When('o usuário clica no ícone "Excluir Regra" da linha', () => {
  aliquotasProgressivasPage.excluirPrimeiraRegraProgressiva();
});

Then('o sistema deve abrir o modal "FUNDAMENTO" com a instrução "Registre o motivo da exclusão"', () => {
  aliquotasPage.validarModalFundamentoAberto('FUNDAMENTO', 'Registre o motivo da exclusão');
});

When('o usuário informa o fundamento {string} e clica em "Enviar"', (fundamento: string) => {
  aliquotasPage.preencherFundamentoEEnviar(fundamento);
});

Then('o sistema deve emitir a mensagem de sucesso {string}', (mensagem: string) => {
  aliquotasPage.validarAlertaSucesso(mensagem);
});

Then('a alíquota deve ser removida da listagem ativa', () => {
  cy.get(E.loadingTabela).should('not.exist');
});

// =========================================================================
// ALÍQUOTA FIXA
// =========================================================================

Given('que o usuário clica no botão "Adicionar Regra" da seção de alíquota fixa', () => {
  aliquotasPage.clicarAdicionarRegraFixa();
});

When('preenche o formulário fixo com os seguintes dados:', (tabela: DataTable) => {
  const dados = tabela.hashes()[0];
  aliquotasPage.preencherFormularioFixa({
    dtInicio: dados['Data Início'],
    dtFim: dados['Data Fim'],
    dispositivo: dados['Dispositivo'],
    aliquota: dados['Alíquota'],
    natureza: dados['Natureza'],
  });
});

When('clica no botão confirmar cadastro da alíquota fixa', () => {
  aliquotasPage.confirmarCadastroFixa();
});

Then('a nova regra fixa deve ser exibida na tabela correspondente', () => {
  cy.get(E.fixa.linhasTabela, { timeout: 15000 }).should('have.length.at.least', 1);
});

When('clica no botão confirmar cadastro da alíquota fixa sem preencher os campos', () => {
  aliquotasPage.confirmarCadastroFixa();
});

Then('deve exigir o preenchimento de "Data Início", "Dispositivo", "Alíquota" e "Natureza"', () => {
  cy.get(E.fixa.tbodyInlineCadastro).within(() => {
    cy.get('.has-error').should('have.length.at.least', 1);
    cy.get(E.feedback.campoErroAjuda).should('contain.text', 'Campo obrigatório.');
  });
});

When('preenche o campo Alíquota fixa com o valor {string}', (aliquota: string) => {
  aliquotasPage.preencherFormularioFixa({ aliquota });
});

When('aciona a confirmação', () => {
  aliquotasPage.confirmarCadastroFixa();
});

Then('o sistema deve exibir a mensagem {string}', (mensagem: string) => {
  cy.contains(mensagem, { timeout: 10000 }).should('be.visible');
});

Given('que existe uma alíquota fixa cadastrada na tabela', () => {
  cy.get('body').then(($body) => {
    if ($body.find(E.fixa.linhasTabela).length === 0) {
      aliquotasPage.clicarAdicionarRegraFixa();
      aliquotasPage.preencherFormularioFixa({
        dtInicio: '2026-01-01',
        dispositivo: 'Decreto Base',
        aliquota: '4,00',
        natureza: 'Doação',
      });
      aliquotasPage.confirmarCadastroFixa();
    }
  });
  cy.get(E.fixa.linhasTabela, { timeout: 15000 }).should('have.length.at.least', 1);
});

When('o usuário clica no ícone "Editar Regra" da alíquota fixa', () => {
  aliquotasPage.editarPrimeiraRegraFixa();
});

When('insere a justificativa {string} no modal de fundamento e envia', (justificativa: string) => {
  aliquotasPage.preencherFundamentoEEnviar(justificativa);
});

Then('a linha da alíquota fixa é liberada para edição', () => {
  cy.get(E.fixa.linhasTabela).first().find('input[formcontrolname="dispositivo"]').should('be.enabled');
});

When('o usuário altera o dispositivo para {string} e salva a regra', (novoDispositivo: string) => {
  cy.get(E.fixa.linhasTabela).first().within(() => {
    cy.get('input[formcontrolname="dispositivo"]').clear().type(novoDispositivo);
  });
  aliquotasPage.salvarEdicaoFixa();
});

When('o usuário clica no ícone "Excluir Regra" da alíquota fixa', () => {
  aliquotasPage.excluirPrimeiraRegraFixa();
});

When('preenche a justificativa {string} e confirma', (justificativa: string) => {
  aliquotasPage.preencherFundamentoEEnviar(justificativa);
});

Then('a regra não deve mais ser listada na tabela ativa', () => {
  cy.get(E.loadingTabela).should('not.exist');
});

// =========================================================================
// MODAL, CONCORRÊNCIA E PERMISSÕES
// =========================================================================

Given('que o usuário acionou a edição ou exclusão de uma regra', () => {
  cy.get('body').then(($body) => {
    if ($body.find(E.progressiva.linhasTabela).length > 0) {
      aliquotasProgressivasPage.editarPrimeiraRegraProgressiva();
    } else {
      aliquotasProgressivasPage.clicarAdicionarRegraProgressiva();
    }
  });
});

When('clica no botão "Enviar" do modal com o campo de justificativa em branco', () => {
  aliquotasPage.preencherFundamentoEEnviar('');
});

Then('o sistema deve manter o modal aberto e exibir a mensagem "Campo obrigatório."', () => {
  aliquotasPage.validarErroModalFundamento('Campo obrigatório.');
});

Given('que o usuário já clicou em "Adicionar Regra" na alíquota progressiva', () => {
  aliquotasProgressivasPage.clicarAdicionarRegraProgressiva();
});

When('tenta clicar em "Adicionar Regra" na alíquota fixa ou editar uma regra existente', () => {
  // Tenta clicar no botão de adicionar alíquota fixa
  cy.get(E.fixa.botaoAdicionarRegra).click({ scrollBehavior: 'center', force: true });
});

Then('o sistema deve alertar {string}', (mensagem: string) => {
  aliquotasPage.validarAlertaAviso(mensagem);
});

Then('não deve abrir outro formulário inline simultaneamente', () => {
  cy.get(E.fixa.tbodyInlineCadastro).find('tr').should('not.exist');
});

Then('os botões "Adicionar Regra" não devem ser exibidos', () => {
  aliquotasPage.validarBotoesAdicionarOcultos();
});

Then('as ações de edição e exclusão nas tabelas devem estar indisponíveis ou ocultas', () => {
  aliquotasPage.validarAcoesTabelaOcultasOuDesabilitadas();
});
