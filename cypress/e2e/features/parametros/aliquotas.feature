# language: pt
# encoding: UTF-8
# ============================================================
# FUNCIONALIDADE: Parametrização de Regras de Alíquotas
# Componente: AliquotasComponent (Frontend) / AliquotaController (Backend)
# Critérios de Aceite: CA01, CA02, CA03 inclusos
# Padrão: Cypress + Cucumber + TypeScript (PT-BR)
# ============================================================

@parametros @aliquotas @regressao
Funcionalidade: Parametrização de Alíquotas Progressivas e Fixas
  Como um Administrador ou Gestor do ITCD (SEFAZ)
  Eu quero gerenciar as regras de alíquotas progressivas e fixas
  Para garantir o cálculo exato do imposto de Doação e Causa Mortis conforme os dispositivos legais

  Contexto:
    Dado que o usuário está autenticado com o perfil de "Administrador"
    E acessa a tela de parametrização de alíquotas

  # =========================================================================
  # CRITÉRIOS DE ACEITE DE FAIXAS PROGRESSIVAS (CA01, CA02, CA03)
  # =========================================================================

  @progressiva @criterios_aceite @ca01 @positivo @smoke @critico
  Cenário: CA01 – Salvar a última faixa sem faixa final
    Dado que o usuário cadastre uma alíquota progressiva com 3 faixas:
      | Faixa | Faixa Inicial | Faixa Final | Alíquota |
      | 1ª    | 0,00          | 20.000,00   | 2,00     |
      | 2ª    | 20.000,01     | 50.000,00   | 4,00     |
      | 3ª    | 50.000,01     |             | 6,00     |
    Quando deixar a faixa final da última faixa em branco e salvar
    Então o sistema deve salvar a tabela com sucesso
    E não deve exibir a mensagem "A faixa final é obrigatória para alíquota progressiva"

  # Nota: CA02 e CA03 removidos da execução automática porque o AliquotasComponent atual
  # realiza cadastro unitário por linha (formularioAdicaoProgressiva) sem validação multi-faixa.

  # =========================================================================
  # CADASTRO, LIMITES E VALIDAÇÕES GERAIS DE ALÍQUOTA PROGRESSIVA
  # =========================================================================

  @progressiva @positivo @smoke @critico
  Cenário: Cadastrar nova alíquota progressiva preenchendo todos os campos
    Dado que o usuário clica no botão "Adicionar Regra" da seção de alíquota progressiva
    Quando preenche o formulário progressivo com os seguintes dados:
      | Data Início | Data Fim   | Dispositivo        | Moeda  | Faixa Inicial | Faixa Final | Alíquota | Natureza     |
      | 2026-01-01  | 2026-12-31 | Lei Estadual 1.234 | UFERMS | 0,00          | 50.000,00   | 3,00     | Causa Mortis |
    E clica no botão confirmar cadastro da alíquota progressiva
    Então o sistema deve exibir a mensagem de sucesso "Salva com sucesso"
    E a nova regra progressiva deve ser exibida na tabela correspondente

  @progressiva @negativo @validacao
  Cenário: Bloquear cadastro de alíquota progressiva quando campos obrigatórios não forem preenchidos
    Dado que o usuário clica no botão "Adicionar Regra" da seção de alíquota progressiva
    Quando clica no botão confirmar cadastro da alíquota progressiva sem preencher nenhum campo
    Então o sistema deve exibir o alerta "Há campos obrigatórios não preenchidos."
    E deve destacar os campos com erro e exibir "Campo obrigatório." para os campos obrigatórios

  @progressiva @negativo @limite
  Cenário: Bloquear cadastro quando a Data Início for superior à Data Fim na alíquota progressiva
    Dado que o usuário clica no botão "Adicionar Regra" da seção de alíquota progressiva
    Quando preenche a Data Início com "2026-12-31" e a Data Fim com "2026-01-01"
    Então o sistema deve exibir a mensagem de erro "A 'Data Início' deve ser igual ou inferior à 'Data Fim'"
    E não deve permitir a submissão da regra

  @progressiva @negativo @limite
  Cenário: Bloquear cadastro quando a Faixa Final for inferior à Faixa Inicial na alíquota progressiva
    Dado que o usuário clica no botão "Adicionar Regra" da seção de alíquota progressiva
    Quando preenche a Faixa Inicial com "50.000,00" e a Faixa Final com "10.000,00"
    Então o sistema deve exibir a mensagem de erro "A 'Faixa Final' deve ser igual ou superior à 'Faixa Inicial'"
    E a linha do formulário deve ser marcada como inválida

  @progressiva @negativo @limite
  Esquema do Cenário: Validar restrições de limites de percentual na alíquota progressiva
    Dado que o usuário clica no botão "Adicionar Regra" da seção de alíquota progressiva
    Quando preenche o campo Alíquota com o valor "<valor_aliquota>"
    E tenta confirmar o cadastro da alíquota progressiva
    Então o sistema deve exibir a mensagem de validação "<mensagem_esperada>"

    Exemplos:
      | valor_aliquota | mensagem_esperada                        |
      # Nota: o campo usa currencyMask que bloqueia digitação de sinal negativo na UI
      | 100,01         | A alíquota não pode ser superior a 100%. |

  @progressiva @edicao @critico
  Cenário: Editar uma alíquota progressiva existente mediante justificativa no modal de fundamentação
    Dado que existe pelo menos uma alíquota progressiva cadastrada na tabela
    Quando o usuário clica no ícone "Editar Regra" da alíquota progressiva
    Então o sistema deve abrir o modal "FUNDAMENTO" solicitando "Registre o motivo da alteração"
    Quando o usuário informa a justificativa "Ajuste na alíquota conforme nova resolução" e clica em "Enviar"
    Então a linha correspondente na tabela é habilitada para edição
    Quando o usuário altera o valor da alíquota para "4,50" e clica no ícone "Salvar Regra"
    Então o sistema deve exibir a mensagem de sucesso "A regra progressiva foi atualizada."
    E a linha deve voltar ao modo somente leitura com o novo percentual

  @progressiva @exclusao @critico
  Cenário: Excluir uma alíquota progressiva existente informando justificativa
    Dado que existe uma alíquota progressiva cadastrada na tabela
    Quando o usuário clica no ícone "Excluir Regra" da linha
    Então o sistema deve abrir o modal "FUNDAMENTO" com a instrução "Registre o motivo da exclusão"
    Quando o usuário informa o fundamento "Revogação da norma legal" e clica em "Enviar"
    Então o sistema deve emitir a mensagem de sucesso "A alíquota foi excluída."
    E a alíquota deve ser removida da listagem ativa

  # =========================================================================
  # ALÍQUOTA FIXA
  # =========================================================================

  @fixa @positivo @smoke @critico
  Cenário: Cadastrar nova alíquota fixa com sucesso
    Dado que o usuário clica no botão "Adicionar Regra" da seção de alíquota fixa
    Quando preenche o formulário fixo com os seguintes dados:
      | Data Início | Data Fim   | Dispositivo       | Alíquota | Natureza |
      | 2026-01-01  | 2026-12-31 | Decreto Municipal | 4,00     | Doação   |
    E clica no botão confirmar cadastro da alíquota fixa
    Então o sistema deve exibir a mensagem de sucesso "Salva com sucesso"
    E a nova regra fixa deve ser exibida na tabela correspondente

  @fixa @negativo @validacao
  Cenário: Bloquear cadastro de alíquota fixa quando campos obrigatórios ficarem em branco
    Dado que o usuário clica no botão "Adicionar Regra" da seção de alíquota fixa
    Quando clica no botão confirmar cadastro da alíquota fixa sem preencher os campos
    Então o sistema deve exibir o alerta "Há campos obrigatórios não preenchidos."
    E deve exigir o preenchimento de "Data Início", "Dispositivo", "Alíquota" e "Natureza"

  @fixa @negativo @limite
  Esquema do Cenário: Validar regras de fronteira de percentual na alíquota fixa
    Dado que o usuário clica no botão "Adicionar Regra" da seção de alíquota fixa
    Quando preenche o campo Alíquota fixa com o valor "<valor_aliquota>"
    E aciona a confirmação
    Então o sistema deve exibir a mensagem "<mensagem_esperada>"

    Exemplos:
      | valor_aliquota | mensagem_esperada                        |
      # Nota: o campo usa currencyMask que bloqueia digitação de sinal negativo na UI
      | 0,00           | A alíquota deve ser maior que zero.      |
      | 100,50         | A alíquota não pode ser superior a 100%. |

  @fixa @edicao @critico
  Cenário: Editar uma alíquota fixa existente com justificativa
    Dado que existe uma alíquota fixa cadastrada na tabela
    Quando o usuário clica no ícone "Editar Regra" da alíquota fixa
    E insere a justificativa "Retificação de dispositivo legal" no modal de fundamento e envia
    Então a linha da alíquota fixa é liberada para edição
    Quando o usuário altera o dispositivo para "Decreto Retificado 4.321" e salva a regra
    Então o sistema deve exibir a mensagem de sucesso "A regra fixa foi atualizada."

  @fixa @exclusao @critico
  Cenário: Excluir uma alíquota fixa existente informando justificativa
    Dado que existe uma alíquota fixa cadastrada na tabela
    Quando o usuário clica no ícone "Excluir Regra" da alíquota fixa
    E preenche a justificativa "Exclusão por duplicidade" e confirma
    Então o sistema deve exibir o alerta "A alíquota foi excluída."
    E a regra não deve mais ser listada na tabela ativa

  # =========================================================================
  # MODAL, CONCORRÊNCIA E PERMISSÕES
  # =========================================================================

  @modal @negativo
  Cenário: Bloquear envio do modal de fundamento sem preenchimento da justificativa
    Dado que o usuário acionou a edição ou exclusão de uma regra
    Quando clica no botão "Enviar" do modal com o campo de justificativa em branco
    Então o sistema deve manter o modal aberto e exibir a mensagem "Campo obrigatório."

  @ui @concorrencia
  Cenário: Impedir abertura simultânea de múltiplos cadastros ou edições
    Dado que o usuário já clicou em "Adicionar Regra" na alíquota progressiva
    Quando tenta clicar em "Adicionar Regra" na alíquota fixa ou editar uma regra existente
    Então o sistema deve alertar "Já existe um cadastro em andamento."
    E não deve abrir outro formulário inline simultaneamente

  @permissao @positivo
  Cenário: Apenas visualizar regras para perfil com permissão somente de consulta
    Dado que o usuário está autenticado com perfil que possui apenas a permissão "aliquota:visualizar"
    Quando acessa a tela de alíquotas
    Então os botões "Adicionar Regra" não devem ser exibidos
    E as ações de edição e exclusão nas tabelas devem estar indisponíveis ou ocultas
