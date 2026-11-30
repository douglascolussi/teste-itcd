# language: pt
# encoding: UTF-8

@itcd @distribuicao @pendentes_distribuicao @regressao
Funcionalidade: Gestão e Distribuição de Declarações Pendentes de Distribuição
  Como um usuário com perfil gerencial no sistema ITCD
  Quero gerenciar as declarações pendentes de distribuição
  Para validar a criação de guias em todas as naturezas e tipos de operação, a seleção de declarações e a atribuição de avaliadores fiscais

  Contexto:
    Dado que acesso o sistema com perfil gerencial para distribuição
    E navego para a página de Pendentes de Distribuição

  @criacao_guias_todos_tipos
  Cenário: Gerar guias para todos os tipos e naturezas de operação com JSON padrão e dados aleatórios
    Dado que existem guias cadastradas para todas as naturezas e tipos de operação utilizando JSON padrão com dados aleatórios
    Quando navego para a página de Pendentes de Distribuição
    Então devo visualizar a listagem de declarações pendentes de distribuição

  @listagem @alerta_inicial
  Cenário: Validar estado inicial da tela com alerta de seleção necessária
    Então devo visualizar a listagem de declarações pendentes de distribuição
    E devo visualizar o alerta informando que é necessário selecionar uma ou mais declarações
    E o formulário de seleção de avaliador deve estar oculto

  @selecao_individual @cancelar
  Cenário: Selecionar declaração e cancelar distribuição
    Quando seleciono a primeira declaração disponível para distribuição
    Então o alerta de necessidade de seleção não deve mais ser exibido
    E o formulário de seleção de avaliador deve ser exibido
    Quando clico no botão Cancelar da distribuição
    Então o formulário de seleção de avaliador deve ser ocultado

  @validacao_formulario
  Cenário: Validar obrigatoriedade do avaliador fiscal ao tentar distribuir
    Quando seleciono a primeira declaração disponível para distribuição
    E tento distribuir sem selecionar um avaliador
    Então devo visualizar a mensagem de campo obrigatório para o avaliador

  @distribuicao_sucesso @smoke
  Cenário: Distribuir declaração com sucesso para um avaliador
    Quando seleciono a primeira declaração disponível para distribuição
    E seleciono um avaliador fiscal disponível
    E clico em distribuir as declarações selecionadas
    Então devo visualizar a mensagem de sucesso da distribuição "Avaliador(es) inserido(s) com sucesso!"

  @selecionar_todas
  Cenário: Selecionar e desmarcar todas as declarações pendentes
    Quando clico para selecionar todas as declarações pendentes
    Então todas as declarações distribuíveis devem estar marcadas
    Quando clico novamente para desmarcar todas as declarações
    Então nenhuma declaração deve estar marcada

  @paginacao
  Cenário: Alterar quantidade de itens exibidos por página
    Quando altero a quantidade de itens por página para 20
    Então os controles de paginação devem estar visíveis

  @visualizacao_guia
  Cenário: Acessar resumo da declaração a partir da lista
    Quando clico para visualizar os detalhes da primeira declaração da lista
    Então devo ser redirecionado para a tela de visualização da guia

