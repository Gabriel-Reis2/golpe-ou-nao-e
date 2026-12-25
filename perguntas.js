// Situações do quiz. Para mudar o conteúdo do site, edite só este arquivo.
// canal: por onde a situação chega (Ligação, WhatsApp, Instagram, E-mail...)
// resposta: "golpe" ou "seguro"
// sabia: uma informação que pouca gente conhece sobre o assunto
const PERGUNTAS = [
  {
    tema: "Conhecido vendendo tudo nos stories",
    canal: "Instagram",
    contexto: "Um amigo que você segue há anos posta nos stories, no perfil de sempre dele:",
    remetente: "Seu amigo Rafael (perfil verdadeiro)",
    mensagem: "Gente, tô de mudança e vendendo tudo! Geladeira R$ 600, TV R$ 450, sofá R$ 300. Muita gente chamando, então só seguro com Pix. Me chama no direct!",
    resposta: "golpe",
    sinais: ["Pede Pix antes de você ver o produto.", "Preço baixo e pressa: \"muita gente chamando\".", "Só quer conversar pelo direct."],
    sabia: "O perfil é mesmo do seu amigo, mas foi invadido. O golpista costuma desativar os comentários para ninguém avisar os outros.",
    dica: "Ligue para a pessoa fora do Instagram antes de pagar."
  },
  {
    tema: "Contato salvo pedindo dinheiro",
    canal: "WhatsApp",
    contexto: "Na mesma conversa de sempre, com a foto e o número de sempre, sua amiga escreve:",
    remetente: "Mari (contato salvo)",
    mensagem: "Amiga, tá por aí? Meu limite do Pix acabou e preciso pagar a oficina agora. Consegue R$ 480 pra mim? À noite te devolvo. Vou mandar a chave do mecânico. Não consigo atender, tô em reunião.",
    resposta: "golpe",
    sinais: ["A chave Pix é de outra pessoa.", "Diz que não pode atender.", "Precisa ser agora."],
    sabia: "Quem invade a conta por um aparelho conectado pode ler as conversas antigas e imitar o jeito da pessoa escrever.",
    dica: "Faça uma ligação comum, sem ser pelo WhatsApp. Se não atender, espere. Não faça o Pix."
  },
  {
    tema: "Irmã pedindo dinheiro",
    canal: "WhatsApp e ligação",
    contexto: "Sua irmã pede R$ 200 emprestados no WhatsApp. Você liga para o número dela, em uma ligação comum, e ela atende:",
    remetente: "Sua irmã, na ligação",
    mensagem: "Fui eu que pedi, sim! É para o remédio do Léo. Pode mandar na minha chave de sempre, aquela com o meu nome.",
    resposta: "seguro",
    sinais: ["Você confirmou por outro caminho.", "Foi você quem ligou.", "A chave é dela e está no nome dela."],
    sabia: "Ligar você mesmo vale mais do que receber uma ligação: o número que aparece na tela quando alguém liga pode ser falsificado.",
    dica: "Transforme isso em hábito: pediu dinheiro, você liga. Quem é de verdade entende."
  },
  {
    tema: "Convite de aniversário com código",
    canal: "WhatsApp",
    contexto: "Um primo, contato salvo, manda um convite bonito com um link. A página pede o seu número e mostra um código para você digitar no WhatsApp:",
    remetente: "Primo Diego (contato salvo)",
    mensagem: "Vou fazer 30 anos e quero você lá! Confirma sua presença aqui: http://convite-do-diego.example",
    resposta: "golpe",
    sinais: ["Convite não precisa de código do WhatsApp.", "O link leva para fora do aplicativo.", "O primo pode ter caído no mesmo golpe antes."],
    sabia: "Digitar esse código conecta o aparelho do golpista à sua conta. Seu WhatsApp continua funcionando, e você nem percebe.",
    dica: "Abra o WhatsApp, vá em \"Aparelhos conectados\" e remova o que você não reconhecer."
  },
  {
    tema: "Amigo vendendo uma bicicleta",
    canal: "Instagram",
    contexto: "Uma colega do trabalho posta nos stories. Ontem, no almoço, ela já tinha comentado dessa venda com você:",
    remetente: "Sua colega Bianca",
    mensagem: "Vendo minha bicicleta por R$ 700. Quem quiser, vem aqui em casa ver e testar. Só paga na hora, se gostar.",
    resposta: "seguro",
    sinais: ["Ela já tinha falado disso pessoalmente.", "Você vê o produto antes de pagar.", "Não pede sinal nem tem pressa."],
    sabia: "O que separa a venda real do golpe não é o perfil ser conhecido: é poder ver o produto antes de pagar.",
    dica: "Em compras entre conhecidos, combine de pagar só na entrega."
  },
  {
    tema: "Advogado com dados do seu processo",
    canal: "WhatsApp",
    contexto: "Você tem um processo na Justiça. Chega uma mensagem com a foto do seu advogado, o seu nome completo e o número certo do processo:",
    remetente: "Dr. Paulo – Novo número do escritório",
    mensagem: "Ótima notícia: ganhamos! Seu valor de R$ 18.450 foi liberado. Para receber hoje, falta só pagar as custas de R$ 890 por Pix.",
    resposta: "golpe",
    sinais: ["Cobra antes para liberar um dinheiro.", "Número diferente do que você conhecia.", "Prazo: precisa ser hoje."],
    sabia: "Muitos processos podem ser consultados por qualquer pessoa. Saber os seus dados não prova que é o seu advogado.",
    dica: "Ligue para o escritório no número antigo. A OAB também tem o ConfirmADV, um serviço para conferir se é mesmo o advogado."
  },
  {
    tema: "Pix que caiu por engano",
    canal: "Ligação",
    contexto: "Caem R$ 300 na sua conta. Você confere no extrato, e o dinheiro entrou mesmo. Logo depois, alguém liga:",
    remetente: "Pessoa educada, pedindo desculpas",
    mensagem: "Errei um número da chave e mandei para você. Pode me devolver, por favor? Só que faz nesta outra chave, porque aquela conta está com problema.",
    resposta: "golpe",
    sinais: ["Pede a devolução em outra chave.", "Dá uma desculpa para não usar a conta de origem."],
    sabia: "É o golpe da devolução em dobro: você devolve em outra conta, e o golpista ainda reclama no banco para tirar o valor da sua. Você perde duas vezes.",
    dica: "Abra esse Pix no extrato e use a opção de devolver do próprio aplicativo. Assim o dinheiro volta para a conta de onde saiu."
  },
  {
    tema: "Você ligou para o banco",
    canal: "Ligação",
    contexto: "Você viu uma compra estranha e ligou para o número que está atrás do seu cartão. Quem atende diz:",
    remetente: "Atendimento do banco",
    mensagem: "Para localizar o seu cadastro, me confirme o seu nome completo e o CPF. Não me informe a sua senha em nenhum momento.",
    resposta: "seguro",
    sinais: ["Foi você quem ligou, para o número oficial.", "Nome e CPF servem para achar o cadastro.", "Não pede senha, código nem Pix."],
    sabia: "O mesmo pedido seria suspeito se a pessoa tivesse ligado para você. O que muda tudo é quem começou o contato.",
    dica: "Recebeu ligação do banco? Desligue e ligue você, de preferência de outro telefone."
  },
  {
    tema: "Banco que pede para ver a sua tela",
    canal: "Ligação",
    contexto: "Aparece o nome do seu banco na tela. A pessoa sabe o seu nome, o seu CPF e até a sua agência:",
    remetente: "\"Gerente\" do seu banco",
    mensagem: "Tem um invasor na sua conta agora. Não vou pedir senha, fique tranquilo. Só vou te chamar por vídeo, e você compartilha a tela para eu bloquear com você.",
    resposta: "golpe",
    sinais: ["Banco não pede para ver a tela do seu celular.", "Assusta e depois acalma, para ganhar confiança.", "Foi ele quem ligou."],
    sabia: "Com a tela compartilhada, ele vê seu saldo e os códigos que chegam. Dizer \"não vou pedir senha\" é uma forma de parecer honesto. E dados como CPF podem vir de vazamentos.",
    dica: "Desligue. Se já compartilhou, pare na hora, desligue a internet do celular e ligue para o banco de outro aparelho."
  },
  {
    tema: "Boleto com os seus dados certos",
    canal: "E-mail",
    contexto: "Chega a fatura da sua internet, com seu nome, endereço e valor corretos. No aplicativo do banco, antes de pagar, aparece:",
    remetente: "Tela de confirmação do pagamento",
    mensagem: "Valor: R$ 99,90. Vencimento: dia 10. Quem vai receber: J. R. Souza Pagamentos.",
    resposta: "golpe",
    sinais: ["Quem recebe não é a empresa de internet.", "O resto está certo justamente para você não conferir."],
    sabia: "O boleto pode ser idêntico ao verdadeiro, com o seu nome e tudo. O nome de quem recebe, na tela do banco, é o que mais entrega o golpe.",
    dica: "Leia sempre o nome de quem vai receber. Na dúvida, pegue o boleto no site ou aplicativo da empresa."
  },
  {
    tema: "Imposto de uma compra internacional",
    canal: "Aplicativo",
    contexto: "Você comprou em um site de fora do Brasil. Sem clicar em link nenhum, abriu o aplicativo oficial dos Correios e digitou o código da sua encomenda:",
    remetente: "Aplicativo dos Correios",
    mensagem: "Objeto aguardando pagamento do imposto. Faça o pagamento por aqui para liberar a entrega.",
    resposta: "seguro",
    sinais: ["Você abriu o aplicativo oficial por conta própria.", "O código é o da sua compra.", "O pagamento é feito dentro do aplicativo."],
    sabia: "A cobrança de imposto existe de verdade, e por isso o golpe da encomenda engana tanto. O perigo está no link que chega por mensagem.",
    dica: "Nunca pague pelo link da mensagem. Abra o aplicativo ou digite o endereço você mesmo."
  },
  {
    tema: "Áudio com a voz da sua mãe",
    canal: "WhatsApp",
    contexto: "Chega um áudio no WhatsApp da sua mãe, no número de sempre. A voz é igualzinha à dela:",
    remetente: "Mãe (contato salvo)",
    mensagem: "Filho, bati o carro, mas estou bem. Preciso de R$ 1.500 agora para o guincho e o conserto do outro carro. Manda nesta chave do rapaz. Não conta para o seu pai, que ele vai ficar nervoso.",
    resposta: "golpe",
    sinais: ["Pede segredo, para você não confirmar com ninguém.", "A chave é de outra pessoa.", "Usa susto e urgência."],
    sabia: "Com inteligência artificial, dá para imitar uma voz a partir de áudios e vídeos publicados. Número certo e voz certa já não são prova.",
    dica: "Combine hoje com a família uma palavra secreta para emergências. Quem não souber a palavra não é da família."
  }
];
