/**
 * DESPACHA, BRASÍLIA! - Base de Dados Educativa (Com Demandas Diretas e Tramitações Multi-Etapas)
 * Quando o jogador erra, o NPC explica apenas o SEU próprio papel e por que não pode atender,
 * SEM entregar qual é a resposta correta!
 */

window.GAME_DATA = {
  // =========================================================================
  // ENCICLOPÉDIA DOS CARGOS E PODERES (Guia Rápido)
  // =========================================================================
  roles: {
    planalto: {
      id: 'planalto',
      name: 'Presidente da República',
      subtitle: 'e Ministros de Estado',
      power: 'Poder Executivo Federal',
      building: 'Palácio do Planalto (Norte / Esquerda)',
      icon: '🎖️',
      color: '#10b981',
      accentColor: '#f59e0b',
      mandate: '4 anos (voto direto majoritário)',
      summary: 'Administra o governo federal, executa as leis, gere o orçamento da União, comanda ministérios e sanciona ou veta leis aprovadas pelo Congresso.',
      responsibilities: [
        'Sancionar (aprovar) ou vetar projetos de lei aprovados pelo Congresso Nacional',
        'Executar políticas públicas nacionais (SUS, universidades federais, rodovias BRs, programas sociais)',
        'Nomear Ministros de Estado e indicar Ministros do STF (que depois passam pelo Senado)',
        'Administrar o Orçamento Federal e representar o Brasil internacionalmente'
      ],
      notResponsible: 'Não cria leis sozinho (exceto Medidas Provisórias urgentes que o Congresso precisa aprovar), não julga processos judiciais e não cuida de zeladoria de bairros (ruas locais, coleta de lixo).',
      npcDialogueIntro: 'Olá, cidadão! Aqui no Palácio do Planalto nós executamos as políticas nacionais e administramos a União!',
      wrongDeliveryGeneric: 'Calma lá! Eu sou o Presidente da República (Poder Executivo Federal). Eu administro políticas nacionais, comando Ministérios e sanciono leis já votadas, mas não posso resolver essa etapa aqui!'
    },

    camara: {
      id: 'camara',
      name: 'Deputado Federal',
      subtitle: '513 Representantes do Povo',
      power: 'Poder Legislativo Federal (Câmara dos Deputados)',
      building: 'Congresso Nacional — Cúpula Virada para Cima (Leste / Fundo-Direita)',
      icon: '🏛️',
      color: '#3b82f6',
      accentColor: '#60a5fa',
      mandate: '4 anos (voto proporcional por estado)',
      summary: 'Representa o povo brasileiro proporcionalmente à população de cada estado. Propõe, debate e vota leis federais e fiscaliza os atos do Poder Executivo.',
      responsibilities: [
        'Propor, debater e votar Projetos de Lei (PL) e Emendas à Constituição (PEC) de alcance nacional',
        'Representar a população brasileira de forma proporcional ao tamanho de cada Estado/DF',
        'Fiscalizar os gastos e atos do Presidente e dos Ministérios (inclusive via CPIs)',
        'Autorizar a abertura de processo contra o Presidente da República e iniciar a votação de projetos do Executivo'
      ],
      notResponsible: 'Não executa obras diretamente (não contrata empreiteiras nem asfalta estradas), não julga crimes comuns e não legisla sobre assuntos exclusivos de um único município (como horário de ônibus local).',
      npcDialogueIntro: 'Bem-vindo à Câmara dos Deputados, a Casa do Povo! Aqui criamos leis federais e fiscalizamos o Executivo!',
      wrongDeliveryGeneric: 'Opa! Eu sou Deputado Federal! Meu papel é debater leis nacionais em nome do povo e fiscalizar o governo federal, mas essa tarefa não pertence à nossa pauta!'
    },

    senado: {
      id: 'senado',
      name: 'Senador da República',
      subtitle: '81 Representantes dos Estados e do DF',
      power: 'Poder Legislativo Federal (Senado Federal)',
      building: 'Congresso Nacional — Cúpula Virada para Baixo (Leste / Fundo-Esquerda)',
      icon: '⚖️',
      color: '#6366f1',
      accentColor: '#a5b4fc',
      mandate: '8 anos (3 senadores por Estado e DF, renovados 1/3 e 2/3)',
      summary: 'Representa os 26 Estados e o Distrito Federal com igualdade (3 senadores cada). Revisa e aprova leis federais, sabatina autoridades indicadas e julga crimes de responsabilidade.',
      responsibilities: [
        'Representar paritariamente os Estados e o DF (3 senadores para cada unidade da federação)',
        'Revisar e votar leis aprovadas pela Câmara e propor novos projetos de lei federais',
        'Sabatinar e aprovar indicações do Presidente para cargos como Ministro do STF, PGR e presidente do Banco Central',
        'Autorizar operações financeiras externas da União/Estados e julgar o Presidente em crimes de responsabilidade'
      ],
      notResponsible: 'Não administra prefeituras nem executa obras públicas. Também não declara a inconstitucionalidade definitiva de leis em processos judiciais.',
      npcDialogueIntro: 'Saudações! No Senado Federal garantimos o equilíbrio entre todos os Estados da Federação e revisamos as leis do país!',
      wrongDeliveryGeneric: 'Alto lá! Aqui é o Senado Federal. Nós representamos os Estados, revisamos leis nacionais e sabatinamos autoridades indicadas, mas essa atribuição não é nossa!'
    },

    stf: {
      id: 'stf',
      name: 'Ministro do STF',
      subtitle: '11 Ministros do Supremo Tribunal Federal',
      power: 'Poder Judiciário (Órgão de Cúpula)',
      building: 'Supremo Tribunal Federal — STF (Sul / Direita)',
      icon: '📜',
      color: '#a855f7',
      accentColor: '#e879f9',
      mandate: 'Vitalício até os 75 anos (indicado pelo Presidente e aprovado pelo Senado)',
      summary: 'Guardião da Constituição Federal de 1988. Julga se leis ou atos do governo violam a Constituição e dá a palavra final em controvérsias constitucionais.',
      responsibilities: [
        'Guardar e defender a Constituição Federal de 1988',
        'Julgar Ações Diretas de Inconstitucionalidade (ADI) para anular leis que violem direitos fundamentais',
        'Resolver conflitos constitucionais entre a União, os Estados e os Municípios',
        'Julgar, nos crimes comuns, autoridades com foro por prerrogativa de função (como Presidente e Congressistas)'
      ],
      notResponsible: 'Não cria leis por conta própria (só age quando provocado por ações judiciais), não administra o orçamento de obras públicas e não resolve problemas de zeladoria urbana.',
      npcDialogueIntro: 'Ordem no plenário! O Supremo Tribunal Federal é o guardião da Constituição de 1988 e dos direitos fundamentais.',
      wrongDeliveryGeneric: 'Meritíssimo cidadão, o STF julga a constitucionalidade das leis em processos judiciais, mas não elabora projetos de lei nem executa obras ou serviços administrativos!'
    },

    local: {
      id: 'local',
      name: 'Prefeito, Vereador e Governador',
      subtitle: 'Despacho via Caixa de Correio Municipal / Estadual',
      power: 'Poderes Locais (Municípios e Estados)',
      building: 'Caixa de Correio Federativa (Centro-Sul da Praça)',
      icon: '📮',
      color: '#eab308',
      accentColor: '#fde047',
      mandate: '4 anos (eleitos nos Municípios e Estados)',
      summary: 'Pelo Pacto Federativo, problemas do dia a dia da cidade (ruas, iluminação, ônibus municipal, postos de saúde locais) são dever de Prefeitos e Vereadores; segurança estadual (PM/Polícia Civil) e escolas estaduais cabem aos Governadores.',
      responsibilities: [
        'Prefeito (Executivo Municipal): Tapar buracos de ruas, podar árvores, coleta de lixo, iluminação pública, transporte municipal, creches e UPAs/postos de saúde',
        'Vereador (Legislativo Municipal): Votar o Plano Diretor da cidade, leis de zoneamento urbano, código de posturas e fiscalizar o Prefeito',
        'Governador e Deputado Estadual: Polícia Militar e Civil, hospitais regionais, ensino médio estadual e rodovias estaduais'
      ],
      notResponsible: 'Os Três Poderes em Brasília cuidam de temas NACIONAIS e FEDERAIS. Demandas locais precisam ser enviadas à Prefeitura, Câmara Municipal ou Governo Estadual!',
      npcDialogueIntro: 'Expresso Federativo! Se a demanda é da sua cidade, bairro ou estado, despache aqui que eu envio para o Prefeito, Vereador ou Governador!',
      wrongDeliveryGeneric: 'Opa, cidadão! Aqui no Correio Local eu só envio assuntos de interesse municipal ou estadual (para Prefeitos, Vereadores e Governadores). Essa demanda é de alcance federal!'
    }
  },

  // =========================================================================
  // BANCO DE MISSÕES / DEMANDAS DA POPULAÇÃO (28 Missões: Diretas + Multi-Etapas)
  // =========================================================================
  demands: [
    // =========================================================================
    // MISSÕES ESPECIAIS MULTI-ETAPAS ("TRAMITAÇÃO COMPLETA" ESTILO OVERCOOKED!)
    // =========================================================================
    {
      id: 'multi_01',
      title: 'Tramitação Completa: Marco Legal da Inteligência Artificial',
      description: 'ETAPA 1/3: Um projeto de lei popular sobre IA precisa iniciar sua votação pelos representantes diretos do povo brasileiro.',
      category: '🔥 Tramitação (3 Etapas)',
      isMultiStep: true,
      steps: [
        {
          target: 'camara',
          stepTitle: 'Etapa 1/3: Votação Inicial pelos Representantes do Povo',
          stepDesc: 'O texto-base do Marco Legal da IA precisa ser debatido e aprovado na Casa iniciadora que representa proporcionalmente o povo brasileiro.',
          hint: 'Por onde começa a discussão e votação de projetos de lei de iniciativa popular ou geral?',
          stepSuccess: 'Etapa 1 concluída! Os Deputados Federais aprovaram o texto-base na Câmara! Agora falta a revisão federativa na outra Casa legislativa!'
        },
        {
          target: 'senado',
          stepTitle: 'Etapa 2/3: Revisão Federativa pelos Representantes dos Estados',
          stepDesc: 'Já aprovado na primeira Casa, o projeto agora precisa ser revisado e votado pelos representantes igualitários das 27 unidades federativas.',
          hint: 'No sistema bicameral, qual é a segunda Casa do Congresso que revisa os projetos aprovados pelos Deputados?',
          stepSuccess: 'Etapa 2 concluída! Os Senadores revisaram e aprovaram o projeto! Agora falta a assinatura final do Chefe do Executivo para virar lei!'
        },
        {
          target: 'planalto',
          stepTitle: 'Etapa 3/3: Sanção e Promulgação da Nova Lei',
          stepDesc: 'As duas Casas do Congresso já aprovaram o Marco Legal da IA! Leve o autógrafo da lei para receber a sanção final e entrar em vigor.',
          hint: 'Depois que o Legislativo aprova uma lei nas duas Casas, quem tem o poder de sancioná-la?',
          stepSuccess: 'Tramitação Completa! O Presidente da República sancionou a lei aprovada pela Câmara e pelo Senado!'
        }
      ],
      target: 'camara',
      hint: 'Projetos de lei gerais começam pelos representantes do povo, passam pela revisão dos Estados e terminam na sanção executiva.',
      successSummary: 'Processo Legislativo completo! A lei passou pela Câmara, foi revisada pelo Senado e sancionada pela Presidência!',
      wrongFeedback: {
        planalto: 'Calma! Como Presidente, eu só posso sancionar ou vetar o projeto na ÚLTIMA etapa, depois que as duas Casas do Legislativo tiverem aprovado!',
        camara: 'Nós já aprovamos a nossa parte na Etapa 1! Agora o projeto precisa seguir para a próxima etapa da tramitação constitucional!',
        senado: 'Atenção à ordem de tramitação! Nós atuamos na Etapa 2 (revisão após a primeira Casa), e não na Etapa 1 nem na sanção final!',
        stf: 'O projeto ainda está sendo votado e sancionado! O STF não participa da elaboração nem da sanção de leis ordinárias!',
        local: 'Um Marco Legal Nacional de Inteligência Artificial é competência federal em Brasília, não das prefeituras!'
      }
    },
    {
      id: 'multi_02',
      title: 'Nomeação Constitucional para Vaga no Supremo (2 Etapas)',
      description: 'ETAPA 1/2: Abriu-se uma vaga na Suprema Corte! Primeiro, quem tem a competência constitucional de escolher e indicar oficialmente o jurista?',
      category: '🔥 Freios e Contrapesos (2 Etapas)',
      isMultiStep: true,
      steps: [
        {
          target: 'planalto',
          stepTitle: 'Etapa 1/2: Indicação Oficial do Jurista',
          stepDesc: 'Uma cadeira ficou vaga na mais alta corte do país. Qual autoridade tem a prerrogativa constitucional de indicar o nome do candidato?',
          hint: 'Pelo art. 84, XIV da Constituição, qual Chefe de Poder escolhe e indica os Ministros do STF?',
          stepSuccess: 'Etapa 1 concluída! O Presidente da República assinou a mensagem indicando o jurista! Agora quem deve sabatiná-lo e aprovar o nome?'
        },
        {
          target: 'senado',
          stepTitle: 'Etapa 2/2: Sabatina Pública e Aprovação Parlamentar',
          stepDesc: 'O jurista já foi indicado pelo Executivo! Agora ele precisa passar por sabatina pública e ter seu nome aprovado por maioria absoluta.',
          hint: 'Qual das duas Casas do Congresso tem competência privativa (art. 52, III) para sabatinar e aprovar autoridades indicadas?',
          stepSuccess: 'Freios e Contrapesos concluídos! O Presidente indicou e o Senado Federal sabatinou e aprovou o novo Ministro!'
        }
      ],
      target: 'planalto',
      hint: 'A nomeação de um Ministro do STF exige a participação de dois Poderes: quem indica primeiro e quem sabatina depois?',
      successSummary: 'Exemplo clássico de Freios e Contrapesos: o Presidente indica (Etapa 1) e o Senado sabatina e aprova (Etapa 2)!',
      wrongFeedback: {
        planalto: 'Eu já fiz a indicação na Etapa 1! Pelo sistema de freios e contrapesos, não sou eu quem faz a sabatina parlamentar!',
        camara: 'Os Deputados Federais não indicam nem sabatinam candidatos ao Supremo Tribunal Federal!',
        senado: 'Nós fazemos a sabatina na Etapa 2, mas não podemos sabatinar ninguém antes que o Chefe do Executivo faça a indicação oficial na Etapa 1!',
        stf: 'Embora a vaga seja no nosso tribunal, os Ministros do STF não votam na indicação política nem na sabatina parlamentar!',
        local: 'Autoridades municipais e estaduais não participam da nomeação de Ministros da Suprema Corte!'
      }
    },
    {
      id: 'multi_03',
      title: 'Orçamento e Construção de Novo Instituto Federal (2 Etapas)',
      description: 'ETAPA 1/2: Primeiro é preciso incluir e aprovar a verba na Lei Orçamentária junto aos representantes do povo.',
      category: '🔥 Orçamento & Execução (2 Etapas)',
      isMultiStep: true,
      steps: [
        {
          target: 'camara',
          stepTitle: 'Etapa 1/2: Aprovar Emenda na Lei Orçamentária',
          stepDesc: 'Para que a obra federal possa existir legalmente, os representantes do povo precisam primeiro votar e aprovar a destinação da verba no orçamento.',
          hint: 'Quem debate e vota inicialmente a inclusão de emendas populares no Orçamento da União?',
          stepSuccess: 'Etapa 1 concluída! Verba aprovada no orçamento pelos Deputados! Agora leve para quem comanda o Ministério da Educação executar a obra!'
        },
        {
          target: 'planalto',
          stepTitle: 'Etapa 2/2: Licitar e Executar a Obra via Ministério da Educação',
          stepDesc: 'Com o orçamento aprovado pelo Legislativo, agora o Ministério da Educação (MEC) precisa licitar e construir o campus federal.',
          hint: 'Qual Poder gerencia os Ministérios e executa diretamente obras federais?',
          stepSuccess: 'Dupla concluída! O Legislativo aprovou o orçamento e o Executivo Federal executou a obra do Instituto Federal!'
        }
      ],
      target: 'camara',
      hint: 'Na administração pública, primeiro o Legislativo autoriza o orçamento, e depois o Executivo executa a obra.',
      successSummary: 'Separação clara de funções: o Legislativo vota o orçamento (Etapa 1) e o Executivo constrói e administra o campus (Etapa 2)!',
      wrongFeedback: {
        planalto: 'Como Executivo, eu construo o campus na Etapa 2, mas não posso gastar dinheiro sem que o orçamento seja aprovado primeiro na Etapa 1!',
        camara: 'Nós já aprovamos a verba no orçamento na Etapa 1! Deputado não contrata construtora — agora cabe à administração executiva realizar a obra!',
        senado: 'Esta etapa específica está aguardando primeiro a votação popular da emenda ou a execução ministerial direta!',
        stf: 'O Poder Judiciário não vota orçamento de educação nem constrói prédios escolares!',
        local: 'Trata-se de um Instituto Federal de Educação (rede federal do MEC), e não de uma creche municipal!'
      }
    },
    {
      id: 'multi_04',
      title: 'Lei Inconstitucional: Sanção com Veto Parcial e Controle no STF (2 Etapas)',
      description: 'ETAPA 1/2: O Congresso aprovou uma lei com trechos polêmicos. Primeiro, leve ao Chefe do Executivo para exercer o poder de sanção/veto.',
      category: '🔥 Constitucionalidade (2 Etapas)',
      isMultiStep: true,
      steps: [
        {
          target: 'planalto',
          stepTitle: 'Etapa 1/2: Análise de Sanção ou Veto Presidencial',
          stepDesc: 'O projeto acabou de sair do Congresso. Antes de virar lei, o Chefe do Executivo precisa decidir se sanciona ou veta os artigos.',
          hint: 'Quem analisa projetos recém-aprovados pelo Congresso para sancionar ou vetar?',
          stepSuccess: 'Etapa 1 concluída! A lei foi promulgada, mas um artigo inconstitucional permaneceu! Cidadãos ajuizaram uma ADI: quem julga agora?'
        },
        {
          target: 'stf',
          stepTitle: 'Etapa 2/2: Julgamento de Ação Direta de Inconstitucionalidade (ADI)',
          stepDesc: 'Com a lei em vigor, foi protocolada uma ADI contra o artigo que viola direitos fundamentais da Constituição de 1988.',
          hint: 'Qual é o órgão guardião da Constituição responsável por julgar ADIs e anular artigos inconstitucionais?',
          stepSuccess: 'Controle de Constitucionalidade completo! O STF julgou a ADI e declarou o artigo inconstitucional!'
        }
      ],
      target: 'planalto',
      hint: 'Primeiro ocorre o controle político (sanção/veto do Executivo) e depois o controle judicial concentrado (ADI).',
      successSummary: 'Você vivenciou os dois momentos de filtro constitucional: sanção/veto no Executivo e julgamento de ADI na Suprema Corte!',
      wrongFeedback: {
        planalto: 'Eu já concluí a etapa de sanção/promulgação! Depois que foi ajuizada uma Ação Direta de Inconstitucionalidade (ADI), o julgamento não é no Planalto!',
        camara: 'O projeto já saiu do Legislativo! Agora passa pela etapa executiva de sanção e, depois, pelo controle judicial de constitucionalidade!',
        senado: 'O Senado não sanciona leis nem julga Ações Diretas de Inconstitucionalidade (ADI)!',
        stf: 'Na Etapa 1 o projeto ainda nem foi sancionado ou promulgado! O STF só julga Ação Direta de Inconstitucionalidade contra lei já promulgada (Etapa 2)!',
        local: 'Controle de constitucionalidade de leis federais ocorre exclusivamente nos Poderes da União!'
      }
    },

    // =========================================================================
    // MISSÕES DIRETAS (1 ETAPA)
    // =========================================================================
    // --- CÂMARA DOS DEPUTADOS ---
    {
      id: 'cam_01',
      title: 'Criar Lei Nacional de Proteção contra Golpes Digitais',
      description: 'Cidadãos de todo o Brasil pedem a criação de uma nova lei federal tipificando crimes cibernéticos bancários e aumentando a proteção ao consumidor.',
      category: 'Legislação Federal',
      target: 'camara',
      hint: 'Pense em quem representa diretamente a população brasileira para propor e iniciar o debate de novas leis criminais e civis de alcance nacional.',
      successSummary: 'Deputados Federais representam o povo na Câmara e têm o poder de propor, debater e votar novas leis federais!',
      wrongFeedback: {
        planalto: 'Calma lá! Eu sou o Presidente da República: eu executo as leis existentes e só sanciono ou veto projetos depois que o Parlamento já os aprovou. Eu não posso aprovar uma lei penal sozinho!',
        senado: 'Aqui representamos os 26 Estados e o DF como Casa de revisão federativa! Projetos de lei que nascem diretamente do clamor geral da população começam sua tramitação na outra Casa parlamentar!',
        stf: 'Meritíssimo cidadão, como Ministro do STF eu julgo processos com base nas leis que já existem e na Constituição, mas o Judiciário não pode redigir nem votar novas leis criminais!',
        local: 'Opa! Prefeitos, Vereadores e Governadores não têm competência constitucional para criar leis sobre Direito Penal ou sistema bancário nacional!'
      }
    },
    {
      id: 'cam_02',
      title: 'Fiscalizar Gastos Suspeitos em Ministério via Comissão',
      description: 'Relatórios apontam irregularidades na compra de equipamentos por um Ministério Federal. É preciso convocar o Ministro e abrir fiscalização parlamentar.',
      category: 'Fiscalização do Executivo',
      target: 'camara',
      hint: 'Os representantes eleitos proporcionalmente pelo povo têm a missão constitucional de fiscalizar de perto os gastos dos Ministérios.',
      successSummary: 'Além de legislar, o Deputado Federal fiscaliza os atos e gastos do Poder Executivo, podendo convocar Ministros e instalar CPIs!',
      wrongFeedback: {
        planalto: 'Espera aí! O Ministério faz parte do meu próprio governo Executivo! Você está procurando quem faz a fiscalização parlamentar externa em nome do povo brasileiro!',
        senado: 'Nós aqui cuidamos sobretudo do equilíbrio entre os Estados e de sabatinas de autoridades; essa convocação direta da bancada popular para fiscalizar o Ministério está sendo aguardada na outra ala!',
        stf: 'O Supremo Tribunal Federal só julga ações judiciais formais quando provocado; nós não conduzimos comissões parlamentares para interrogar Ministros sobre gestão orçamentária!',
        local: 'Aqui no Correio Local encaminhamos demandas para Vereadores fiscalizarem Prefeitos ou Deputados Estaduais fiscalizarem Governadores, mas um Ministro de Estado é autoridade federal!'
      }
    },
    {
      id: 'cam_03',
      title: 'Debater Reforma na Tabela do Imposto de Renda',
      description: 'Trabalhadores acompanham uma proposta enviada pelo Executivo para atualizar a faixa de isenção do Imposto de Renda. Onde deve começar a votação?',
      category: 'Processo Legislativo',
      target: 'camara',
      hint: 'Pela Constituição (art. 64), projetos de lei enviados pela Presidência da República sempre começam sua discussão e votação na Casa dos representantes do povo.',
      successSummary: 'Todo projeto de lei de iniciativa do Presidente ou de cidadãos começa sua tramitação e votação pela Câmara dos Deputados!',
      wrongFeedback: {
        planalto: 'Eu já elaborei e enviei essa proposta de reforma! Agora eu não posso votar meu próprio projeto — ele precisa começar a ser debatido e votado pelos representantes do povo!',
        senado: 'Ainda não chegou a nossa vez! Pela Constituição (art. 64), projetos de lei enviados pelo Executivo não começam por aqui: nós só atuamos depois, como Casa revisora!',
        stf: 'Alterar a tabela do Imposto de Renda exige aprovação de lei! Como juízes constitucionais, nós não votamos projetos tributários do governo!',
        local: 'Imposto de Renda é um tributo da União! Prefeitos e Vereadores cuidam apenas de tributos municipais como IPTU e ISS!'
      }
    },
    {
      id: 'cam_04',
      title: 'Votar o Estatuto Nacional do Trabalho por Aplicativo',
      description: 'Motoristas e entregadores de todo o país querem regulamentar direitos previdenciários e jornada em uma lei trabalhista nacional.',
      category: 'Direito do Trabalho',
      target: 'camara',
      hint: 'Legislar sobre Direito do Trabalho é competência federal e o debate inicial ocorre entre os 513 representantes proporcionais da população.',
      successSummary: 'A Câmara dos Deputados reúne 513 deputados de todas as correntes da sociedade para debater e votar leis trabalhistas nacionais!',
      wrongFeedback: {
        planalto: 'Como Chefe do Executivo, eu administro o país e os programas sociais, mas não posso aprovar um novo Estatuto Nacional do Trabalho por conta própria sem o voto dos representantes populares!',
        senado: 'Como esta é uma proposta de grande mobilização das categorias populares de todo o país, o debate inicial das bancadas precisa ocorrer primeiro na outra Casa legislativa antes de vir para nossa revisão!',
        stf: 'Nós julgamos controvérsias constitucionais no Judiciário, mas redigir e votar um estatuto trabalhista completo para uma profissão é papel típico de quem faz as leis!',
        local: 'Pelo artigo 22 da Constituição, Municípios e Estados não podem criar leis sobre Direito do Trabalho ou Previdência Social!'
      }
    },
    {
      id: 'cam_05',
      title: 'Apresentar Projeto de Lei de Iniciativa Popular',
      description: 'Mais de 1,5 milhão de eleitores de pelo menos 5 estados assinaram um projeto de lei anticorrupção e precisam protocolá-lo oficialmente.',
      category: 'Cidadania Ativa',
      target: 'camara',
      hint: 'A Constituição determina que projetos assinados diretamente pelos cidadãos sejam protocolados na Casa que representa o povo brasileiro.',
      successSummary: 'Projetos de Lei de Iniciativa Popular são sempre apresentados perante a Câmara dos Deputados (art. 61, §2º da Constituição)!',
      wrongFeedback: {
        planalto: 'Que bela mobilização cidadã! Porém, aqui no Executivo nós administramos políticas públicas; um projeto de lei assinado pelos eleitores não é protocolado na Presidência!',
        senado: 'Aqui nós representamos os Estados da Federação! Pela Constituição (art. 61, §2º), projetos de iniciativa popular nunca começam sua tramitação por esta Casa!',
        stf: 'O Supremo Tribunal Federal recebe ações judiciais constitucionais, não projetos de lei de iniciativa popular para votação!',
        local: 'Este projeto reúne assinaturas de 5 estados para criar uma lei federal! O Correio Local só despacha projetos de lei de interesse estritamente municipal ou estadual!'
      }
    },

    // --- SENADO FEDERAL ---
    {
      id: 'sen_01',
      title: 'Sabatinar e Aprovar Novo Ministro Indicado ao STF',
      description: 'O Presidente da República já indicou um jurista para uma vaga no Supremo Tribunal Federal. Agora é preciso fazer a sabatina e votar a aprovação.',
      category: 'Equilíbrio entre Poderes',
      target: 'senado',
      hint: 'Pelo sistema de freios e contrapesos, qual instituição tem a competência exclusiva de sabatinar e aprovar autoridades indicadas pelo Executivo?',
      successSummary: 'É competência privativa do Senado Federal sabatinar e aprovar a escolha de Ministros do STF, PGR e diretores do Banco Central!',
      wrongFeedback: {
        planalto: 'Eu acabei de fazer a indicação desse jurista! Pelo princípio da separação dos Poderes, eu não posso sabatinar e aprovar o meu próprio indicado!',
        camara: 'Nós representamos o povo na votação de leis, mas a Constituição não deu aos 513 Deputados Federais o poder de sabatinar Ministros de Tribunais Superiores!',
        stf: 'Nós seremos os futuros colegas do indicado, mas os próprios Ministros do STF não votam para aprovar ou rejeitar indicações presidenciais à Corte!',
        local: 'Prefeitos, Vereadores e Governadores cuidam de assuntos locais e regionais; eles não têm nenhuma participação na escolha de juízes da Suprema Corte do país!'
      }
    },
    {
      id: 'sen_02',
      title: 'Autorizar Empréstimo Internacional para Governos Estaduais',
      description: 'Três Estados brasileiros negociaram um financiamento externo para saneamento e precisam da autorização constitucional para contratar a operação.',
      category: 'Pacto Federativo',
      target: 'senado',
      hint: 'Qual órgão federal representa igualitariamente os 26 Estados e o DF e tem poder exclusivo para autorizar operações financeiras externas?',
      successSummary: 'O Senado Federal representa os Estados e tem competência privativa (art. 52, V da CF) para autorizar empréstimos externos de Estados, DF e União!',
      wrongFeedback: {
        planalto: 'Como Executivo Federal, o Tesouro acompanha as contas, mas autorizar formalmente que Estados contraiam dívida externa é competência exclusiva dos representantes dos Estados no Parlamento!',
        camara: 'Aqui nós representamos a população proporcionalmente, mas controlar limites de dívida pública e autorizar empréstimos internacionais de Estados é atribuição exclusiva da outra Casa!',
        stf: 'Autorizar um financiamento internacional não é um litígio judicial nem uma questão de inconstitucionalidade para os juízes decidirem!',
        local: 'Pegadinha federativa! Mesmo o empréstimo sendo para Estados, nenhum Governador ou Assembleia Estadual pode fechar dívida com banco estrangeiro sem o aval federal específico em Brasília!'
      }
    },
    {
      id: 'sen_03',
      title: 'Revisar Projeto de Lei e Garantir Equilíbrio entre os Estados',
      description: 'Um projeto já aprovado pelos representantes do povo sobre distribuição de fundos regionais precisa agora ser revisado pelos representantes das 27 unidades federativas.',
      category: 'Revisão Legislativa',
      target: 'senado',
      hint: 'No sistema bicameral brasileiro, após a aprovação inicial pelos deputados, qual Casa revisa a lei com 3 representantes por Estado e DF?',
      successSummary: 'O Senado Federal garante que todos os Estados tenham voz igual (3 senadores cada) e atua como Casa revisora das leis aprovadas na Câmara!',
      wrongFeedback: {
        planalto: 'Calma, ainda não posso assinar! No sistema bicameral brasileiro, o Presidente só pode sancionar ou vetar um projeto depois que as DUAS Casas legislativas tiverem votado!',
        camara: 'Nós já discutimos e aprovamos esse projeto aqui! Não podemos votar duas vezes na mesma Casa — agora falta a revisão dos representantes igualitários dos Estados!',
        stf: 'Esse projeto de lei ainda está na metade da sua votação parlamentar! O Judiciário não atua como Casa revisora de projetos de lei em tramitação!',
        local: 'Trata-se de uma lei nacional sobre fundos da União! Câmaras de Vereadores e Assembleias Estaduais não revisam projetos do Parlamento Federal!'
      }
    },
    {
      id: 'sen_04',
      title: 'Aprovar Indicação do Novo Presidente do Banco Central',
      description: 'Um economista foi indicado para presidir o Banco Central do Brasil. É necessário realizar arguição pública na Comissão de Assuntos Econômicos.',
      category: 'Política Econômica',
      target: 'senado',
      hint: 'Assim como embaixadores e ministros de tribunais superiores, a diretoria do Banco Central passa por sabatina pública dos representantes dos Estados.',
      successSummary: 'Cabe exclusivamente ao Senado Federal arguir publicamente e aprovar o presidente e os diretores do Banco Central (art. 52, III, d da CF)!',
      wrongFeedback: {
        planalto: 'Foi a Presidência quem escolheu e indicou o nome desse economista! Mas ele não pode tomar posse sem antes passar pela arguição pública e aprovação parlamentar competente!',
        camara: 'Embora tenhamos comissões de finanças para debater leis, a sabatina e aprovação de presidentes e diretores do Banco Central não faz parte das atribuições dos Deputados!',
        stf: 'O Supremo Tribunal Federal julga causas constitucionais; nós não sabatinamos nem aprovamos nomeações de autoridades econômicas!',
        local: 'Política monetária e direção do Banco Central são temas exclusivos da União, sem participação de Prefeitos, Vereadores ou Governadores!'
      }
    },
    {
      id: 'sen_05',
      title: 'Julgar Crime de Responsabilidade de Alta Autoridade Federal',
      description: 'Após a abertura do processo ser autorizada, foi instaurado julgamento por crime de responsabilidade. Qual órgão funciona como tribunal político para o veredito final?',
      category: 'Freios e Contrapesos',
      target: 'senado',
      hint: 'Uma Casa apenas autoriza a abertura do processo, mas quem processa e julga definitivamente crimes de responsabilidade é a Casa que representa os Estados.',
      successSummary: 'Compete privativamente ao Senado Federal processar e julgar o Presidente e altas autoridades nos crimes de responsabilidade!',
      wrongFeedback: {
        planalto: 'Jamais! Pelo princípio republicano, o Poder Executivo não pode julgar a si mesmo em um processo de crime de responsabilidade!',
        camara: 'O nosso papel constitucional era apenas autorizar a abertura do processo (juízo de admissibilidade), e isso já foi feito! O julgamento final do mérito não ocorre aqui!',
        stf: 'Atenção à diferença: nós julgamos autoridades federais nos crimes COMUNS, mas nos crimes de RESPONSABILIDADE (impeachment), o julgamento final dos votos pertence ao tribunal político parlamentar!',
        local: 'Câmaras Municipais só julgam Prefeitos e Assembleias julgam Governadores. Uma alta autoridade da União é julgada aqui em Brasília!'
      }
    },

    // --- PALÁCIO DO PLANALTO ---
    {
      id: 'pla_01',
      title: 'Sancionar ou Vetar Lei Aprovada pelo Congresso Nacional',
      description: 'As duas Casas legislativas já aprovaram o projeto de incentivo à energia solar. Agora falta a assinatura final (sanção) ou veto para que entre em vigor.',
      category: 'Chefia de Governo',
      target: 'planalto',
      hint: 'Depois que o Poder Legislativo conclui a votação de um projeto de lei, qual Poder tem a atribuição de sancioná-lo ou vetá-lo?',
      successSummary: 'Cabe ao Presidente da República sancionar, promulgar e fazer publicar as leis, ou vetar projetos total ou parcialmente!',
      wrongFeedback: {
        camara: 'Nós já debatemos e aprovamos esse texto! Depois que o Parlamento conclui a votação, não somos nós que damos a sanção ou o veto presidencial!',
        senado: 'O trabalho legislativo das duas Casas já terminou! Agora o autógrafo da lei precisa seguir para quem exerce a Chefia do Poder Executivo!',
        stf: 'O Supremo Tribunal Federal não sanciona nem veta projetos de lei! Nós só analisamos uma lei se alguém ajuizar uma ação questionando sua constitucionalidade!',
        local: 'Prefeitos sancionam leis municipais e Governadores sancionam leis estaduais, mas esta é uma lei federal aprovada para o Brasil inteiro!'
      }
    },
    {
      id: 'pla_02',
      title: 'Executar Obras de Duplicação de Rodovia Federal (BR-101)',
      description: 'O orçamento já foi aprovado na Lei Orçamentária! Agora é preciso que o Ministério dos Transportes licite e execute a obra na rodovia federal.',
      category: 'Infraestrutura Federal',
      target: 'planalto',
      hint: 'Pense em qual Poder comanda os Ministérios e executa diretamente obras administrativas em rodovias federais (BRs).',
      successSummary: 'O Poder Executivo Federal (Presidente e Ministérios) é quem administra o orçamento e executa obras federais como rodovias BRs!',
      wrongFeedback: {
        camara: 'Muita gente confunde! Nós Deputados votamos o orçamento e fiscalizamos, mas parlamentar não gerencia Ministério, não faz licitação e não executa obras diretamente!',
        senado: 'Senadores aprovam leis e o orçamento da União, mas não comandam o Ministério dos Transportes nem administram canteiros de obras em rodovias!',
        stf: 'O Poder Judiciário julga processos e conflitos legais; juízes não contratam construtoras nem executam obras de infraestrutura rodoviária!',
        local: 'Olhe a sigla da via: é uma BR (Rodovia Federal que cruza o país), e não uma rua de bairro nem estrada municipal! Prefeitos e Vereadores não gerenciam rodovias federais!'
      }
    },
    {
      id: 'pla_03',
      title: 'Lançar Campanha Nacional de Vacinação pelo SUS',
      description: 'É preciso comprar milhões de doses de vacinas e coordenar a logística nacional de distribuição pelo Ministério da Saúde para todos os estados.',
      category: 'Política Pública Nacional',
      target: 'planalto',
      hint: 'Coordenar o Ministério da Saúde e executar o Programa Nacional de Imunizações é tarefa da administração pública federal.',
      successSummary: 'O Presidente da República e o Ministro da Saúde (Executivo Federal) comandam a execução de políticas públicas nacionais de saúde!',
      wrongFeedback: {
        camara: 'A lei que criou o SUS já está aprovada! Comprar lotes nacionais de vacinas e administrar o Ministério da Saúde é tarefa de quem executa as políticas públicas, não de quem faz as leis!',
        senado: 'No Senado nós legislamos e fiscalizamos, mas não dirigimos o Ministério da Saúde nem operamos a logística nacional de distribuição de vacinas!',
        stf: 'O STF garante o direito à saúde na Constituição, mas não é o tribunal quem faz compras administrativas nem coordena campanhas de vacinação!',
        local: 'Embora os postos municipais apliquem as doses na população, esta demanda é para a compra nacional e coordenação em todos os estados pelo Ministério da Saúde!'
      }
    },
    {
      id: 'pla_04',
      title: 'Assinar Tratado Internacional de Clima e Comércio',
      description: 'Diplomatas concluíram um acordo ambiental entre países sul-americanos. Quem representa o Brasil como Chefe de Estado para assinar o tratado?',
      category: 'Relações Internacionais',
      target: 'planalto',
      hint: 'Manter relações diplomáticas com Estados estrangeiros e celebrar tratados internacionais em nome da República é atribuição do Chefe de Estado.',
      successSummary: 'O Presidente da República é o Chefe de Estado e de Governo, responsável por celebrar tratados internacionais (sujeitos depois ao referendo do Congresso)!',
      wrongFeedback: {
        camara: 'O Parlamento só analisa tratados internacionais DEPOIS que eles já foram celebrados e assinados por quem exerce a Chefia de Estado do Brasil!',
        senado: 'Nós sabatinamos embaixadores e referendamos acordos depois, mas negociar e assinar inicialmente um tratado internacional em nome do país cabe ao Chefe de Estado!',
        stf: 'O Supremo Tribunal Federal exerce a jurisdição constitucional interna, mas não representa diplomaticamente o Brasil na assinatura de tratados internacionais!',
        local: 'Pela Constituição, Estados e Municípios não têm soberania internacional para celebrar tratados de Estado em nome da República Federativa do Brasil!'
      }
    },
    {
      id: 'pla_05',
      title: 'Expandir Vagas e Laboratórios em Universidades Federais',
      description: 'Estudantes pedem ao Ministério da Educação (MEC) a liberação de verbas já previstas no orçamento para novos laboratórios nas Universidades Federais.',
      category: 'Educação Federal',
      target: 'planalto',
      hint: 'As Universidades Federais e o Ministério da Educação (MEC) fazem parte da estrutura administrativa de qual Poder da União?',
      successSummary: 'O Ministério da Educação (MEC) integra o Poder Executivo Federal, liderado pelo Presidente da República no Palácio do Planalto!',
      wrongFeedback: {
        camara: 'O orçamento anual já foi votado pelo Parlamento! Liberar a verba na prática e administrar o Ministério da Educação (MEC) não é função dos Deputados!',
        senado: 'Nós Senadores apoiamos a educação nas leis, mas não gerenciamos o Ministério da Educação nem administramos o caixa das Universidades Federais!',
        stf: 'Administrar o Ministério da Educação e construir laboratórios universitários é um ato de gestão administrativa, não um julgamento judicial!',
        local: 'Atenção à esfera: Prefeitos cuidam de creches e ensino fundamental, e Governadores cuidam de escolas estaduais; mas aqui estamos falando de Universidades FEDERAIS e do MEC!'
      }
    },

    // --- SUPREMO TRIBUNAL FEDERAL ---
    {
      id: 'stf_01',
      title: 'Julgar Lei que Censura Jornais e Viola a Constituição',
      description: 'Foi aprovada uma norma que proíbe críticas jornalísticas. Partidos e entidades protocolaram uma Ação Direta de Inconstitucionalidade (ADI).',
      category: 'Controle de Constitucionalidade',
      target: 'stf',
      hint: 'Quem tem a missão de guardar a Constituição de 1988 e julgar uma Ação Direta de Inconstitucionalidade (ADI) para anular leis que violem direitos fundamentais?',
      successSummary: 'O STF é o Guardião da Constituição! Cabe aos Ministros do Supremo julgar Ações Diretas de Inconstitucionalidade (ADI) e proteger direitos fundamentais!',
      wrongFeedback: {
        planalto: 'A lei já está em vigor e o que você tem em mãos é uma Ação Direta de Inconstitucionalidade (ADI) — um processo judicial! O Executivo não julga ações judiciais!',
        camara: 'Nós votamos projetos de lei, mas não somos um tribunal! Julgar uma Ação Direta de Inconstitucionalidade (ADI) para anular uma lei vigente cabe à cúpula do Poder Judiciário!',
        senado: 'Mesmo sendo uma Casa de revisão legislativa, o Senado não julga Ações Diretas de Inconstitucionalidade (ADI) contra leis que ferem direitos fundamentais!',
        local: 'Trata-se de uma Ação Direta de Inconstitucionalidade perante a Constituição Federal de 1988! Autoridades municipais e estaduais não julgam ADIs federais!'
      }
    },
    {
      id: 'stf_02',
      title: 'Resolver Conflito Constitucional de Fronteira entre Dois Estados',
      description: 'Dois Estados da Federação entraram em litígio jurídico sobre os limites de seu território e a cobrança de impostos na divisa.',
      category: 'Pacto Constitucional',
      target: 'stf',
      hint: 'Pelo artigo 102 da Constituição, qual órgão tem competência originária para processar e julgar causas e conflitos judiciais entre Estados da Federação?',
      successSummary: 'Compete ao STF processar e julgar originariamente as causas e os conflitos entre a União e os Estados ou entre os Estados entre si (art. 102, I, f da CF)!',
      wrongFeedback: {
        planalto: 'Como Presidente, eu dialogo com todos os estados, mas não sou juiz para dar sentença em um processo judicial de litígio territorial entre dois Estados!',
        camara: 'Disputa jurídica de divisas territoriais entre dois Estados em um processo judicial não é decidida por votação de Deputados Federais!',
        senado: 'Boa reflexão, já que representamos os Estados politicamente! Porém, quando dois Estados entram com uma AÇÃO JUDICIAL um contra o outro, quem julga a causa é o órgão máximo do Poder Judiciário!',
        local: 'Como o conflito envolve DOIS Estados diferentes da Federação, nenhum Governador ou tribunal de um único estado pode impor sua decisão sobre o outro!'
      }
    },
    {
      id: 'stf_03',
      title: 'Garantir Direito Constitucional à Saúde em Recurso Extraordinário',
      description: 'Um processo judicial chegou à última instância discutindo se a Constituição garante o fornecimento de tratamento vital a cidadãos sem recursos.',
      category: 'Direitos Fundamentais',
      target: 'stf',
      hint: 'Qual órgão dá a palavra final em Recursos Extraordinários quando uma decisão judicial depende da interpretação direta da Constituição Federal?',
      successSummary: 'O STF julga Recursos Extraordinários quando uma decisão judicial envolve interpretação direta da Constituição Federal!',
      wrongFeedback: {
        planalto: 'Isto é um Recurso Extraordinário de um processo judicial! O Executivo cumpre as ordens da Justiça, mas quem julga o recurso em última instância é o órgão de cúpula do Judiciário!',
        camara: 'Deputados Federais elaboram leis, mas não julgam Recursos Extraordinários de processos judiciais individuais ou coletivos!',
        senado: 'O Senado não é instância recursal do Poder Judiciário! Não podemos julgar um Recurso Extraordinário sobre direitos fundamentais!',
        local: 'Esse processo já passou pelas instâncias locais e subiu como Recurso Extraordinário constitucional para a instância máxima em Brasília!'
      }
    },
    {
      id: 'stf_04',
      title: 'Anular Decreto que Criou Imposto sem Aprovação de Lei',
      description: 'Um ato normativo tentou cobrar um novo tributo imediatamente sem passar pelo Legislativo, ferindo o princípio constitucional da legalidade tributária.',
      category: 'Guarda da Constituição',
      target: 'stf',
      hint: 'A Constituição proíbe exigir ou aumentar tributo sem lei. Quando uma ação judicial pede para declarar esse ato inconstitucional, quem julga?',
      successSummary: 'O STF protege o contribuinte e a separação dos Poderes anulando atos que violem garantias constitucionais como a legalidade tributária!',
      wrongFeedback: {
        planalto: 'Esta comanda é uma ação judicial pedindo a declaração de inconstitucionalidade de um decreto! Quem julga ações constitucionais não é o Poder Executivo!',
        camara: 'Embora o decreto tenha invadido a competência legislativa, o documento que você trouxe é uma ação judicial de inconstitucionalidade, que só pode ser julgada por magistrados da Corte Constitucional!',
        senado: 'Como se trata de uma ação judicial de controle concentrado de constitucionalidade, o julgamento não cabe aos Senadores!',
        local: 'Prefeitos e Governadores não têm poder para julgar ações de controle concentrado de constitucionalidade federal!'
      }
    },

    // --- CAIXA DE CORREIO LOCAL ---
    {
      id: 'loc_01',
      title: 'Podar Árvores e Trocar Lâmpadas Queimadas da Praça do Bairro',
      description: 'Moradores da Rua das Flores reclamam que os galhos estão encostando na fiação e que três postes estão apagados há uma semana.',
      category: 'Zeladoria Municipal',
      target: 'local',
      hint: 'Reflita sobre o Pacto Federativo: será que a poda de árvores e a iluminação de uma rua específica do bairro são cuidadas pelos Três Poderes federais ou pelo governo da própria cidade?',
      successSummary: 'Zeladoria urbana, poda de árvores e iluminação pública são deveres do PREFEITO (Executivo Municipal), fiscalizado pelos Vereadores!',
      wrongFeedback: {
        planalto: 'Calma lá, cidadão! Eu sou o Presidente da República e cuido de políticas de alcance nacional! Poda de árvores e lâmpadas de uma rua específica do bairro não são atribuições do Governo Federal!',
        camara: 'Opa! Eu sou Deputado Federal e voto leis para o Brasil inteiro! Não sou eu quem cuida da poda de árvores ou da manutenção dos postes do seu bairro!',
        senado: 'Imagina se os 81 Senadores da República fossem gerenciar a troca de lâmpadas e a poda de árvores de cada rua dos mais de 5.500 municípios brasileiros! Isso não é competência do Senado!',
        stf: 'Meritíssimo cidadão, o Supremo Tribunal Federal julga questões constitucionais da nação, não administra serviços de zeladoria urbana do bairro!'
      }
    },
    {
      id: 'loc_02',
      title: 'Tapar Buraco Gigante na Avenida Central do Município',
      description: 'Após as chuvas, abriu-se uma cratera na avenida comercial da cidade, atrapalhando o trânsito local e os comércios da vizinhança.',
      category: 'Infraestrutura Urbana',
      target: 'local',
      hint: 'Avenidas e ruas dentro do perímetro urbano (que não são rodovias federais BRs) são mantidas pela administração de qual esfera federativa?',
      successSummary: 'Asfaltar e manter ruas e avenidas urbanas é atribuição da PREFEITURA (Prefeito), com fiscalização da Câmara de Vereadores!',
      wrongFeedback: {
        planalto: 'O Governo Federal faz obras em rodovias federais (BRs), portos e aeroportos, mas asfaltar ruas e avenidas internas da sua cidade não é atribuição da Presidência da República!',
        camara: 'Deputado Federal cria leis nacionais e fiscaliza a União, mas não executa obras de recapeamento nas avenidas da sua cidade!',
        senado: 'Aqui no Senado tratamos de leis federais e temas de Estado! Manutenção de asfalto em avenida urbana não faz parte das nossas atribuições!',
        stf: 'O Supremo Tribunal Federal guarda a Constituição de 1988, não comanda equipes de asfaltamento e tapa-buracos nas cidades!'
      }
    },
    {
      id: 'loc_03',
      title: 'Mudar Horário e Criar Nova Linha do Ônibus Municipal',
      description: 'Moradores do Bairro Novo pedem que o ônibus circular passe de 15 em 15 minutos no horário de pico até o centro da cidade.',
      category: 'Transporte Local',
      target: 'local',
      hint: 'Pelo artigo 30, V da Constituição, organizar o transporte coletivo que circula dentro da cidade é competência de qual ente federativo?',
      successSummary: 'O transporte coletivo dentro do município é serviço público de interesse local (art. 30, V da CF), gerido pelo PREFEITO e regulado pelos VEREADORES!',
      wrongFeedback: {
        planalto: 'Eu administro a União e os transportes interestaduais/federais, mas definir o quadro de horários do ônibus circular que roda dentro dos bairros da sua cidade não cabe ao Presidente!',
        camara: 'Nós legislamos sobre diretrizes nacionais de trânsito e transporte, mas não votamos o itinerário nem o horário de ônibus de cada bairro do país!',
        senado: 'O Senado Federal revisa leis nacionais e representa os Estados, mas não gerencia as linhas de ônibus circulares de cada município!',
        stf: 'Definir horários e frota de ônibus circular de um bairro é gestão administrativa de interesse local, e não matéria de julgamento no Supremo!'
      }
    },
    {
      id: 'loc_04',
      title: 'Alterar Lei de Zoneamento Urbano e Plano Diretor da Cidade',
      description: 'A comunidade quer discutir a altura máxima dos prédios no bairro e criar uma zona de preservação ambiental municipal no Plano Diretor.',
      category: 'Legislação Municipal',
      target: 'local',
      hint: 'Pense em quem debate e vota as leis específicas de uso do solo e o Plano Diretor dentro de cada município brasileiro.',
      successSummary: 'Votar o Plano Diretor, a lei de zoneamento urbano e o código de posturas da cidade é função dos VEREADORES na Câmara Municipal!',
      wrongFeedback: {
        planalto: 'A Presidência da República não aprova nem altera o Plano Diretor ou as regras de altura de prédios nos bairros de cada cidade (art. 30, VIII da CF)!',
        camara: 'Boa tentativa por pensar no Legislativo! Porém, nós Deputados Federais votamos leis NACIONAIS; nós não votamos o Plano Diretor nem o zoneamento específico de um município!',
        senado: 'Senadores votam leis federais aqui em Brasília; as regras sobre uso e ocupação do solo de cada bairro não são votadas no Senado!',
        stf: 'Elaborar e votar o Plano Diretor e a lei de zoneamento de uma cidade não é função dos juízes do Supremo Tribunal Federal!'
      }
    },
    {
      id: 'loc_05',
      title: 'Reforçar Policiamento Ostensivo da Polícia Militar e Reformar Escola Estadual',
      description: 'A associação de moradores pede mais viaturas da Polícia Militar nas ruas e a reforma do telhado do Colégio Estadual de Ensino Médio.',
      category: 'Gestão Estadual',
      target: 'local',
      hint: 'Polícia Militar, Polícia Civil e a rede de Ensino Médio Estadual não são geridas pela União em Brasília: a qual esfera federativa elas pertencem?',
      successSummary: 'Polícia Militar/Civil e escolas estaduais são responsabilidade do GOVERNADOR do Estado, fiscalizado pelos Deputados Estaduais!',
      wrongFeedback: {
        planalto: 'A União comanda a Polícia Federal e a Polícia Rodoviária Federal, além das Universidades Federais! Já a Polícia Militar e os Colégios Estaduais não são subordinados ao Presidente da República!',
        camara: 'Nós fiscalizamos os órgãos federais da União! Quem fiscaliza a gestão da Polícia Militar e das escolas estaduais não são os Deputados Federais em Brasília!',
        senado: 'Embora representemos os Estados nas leis da União, o Senado não tem poder executivo para comandar batalhões da Polícia Militar nem reformar escolas estaduais!',
        stf: 'Distribuir viaturas da Polícia Militar e reformar telhados de escolas estaduais é ato de gestão executiva regional, não de julgamento no STF!'
      }
    }
  ]
};
