# É golpe ou não é?

Site gratuito que ensina a reconhecer golpes por ligação, WhatsApp, Instagram e e-mail, inclusive os que usam o perfil ou o número de pessoas conhecidas.

Projeto da disciplina Atividade Extensionista II, área de Computação da Uninter.

- **Público:** adultos da comunidade, com atenção especial aos mais velhos
- **ODS:** 4 (Educação de Qualidade) e 16 (Paz, Justiça e Instituições Eficazes)

## Funcionalidades

- Quiz com 12 situações e três respostas ("É golpe", "Pode ser golpe" e "Não é golpe"), com sinais de alerta, um "Você sabia?" e o que fazer após cada resposta
- Resultado final com o que revisar e 5 proteções gratuitas para ativar
- Página "Caí em um golpe, e agora?"
- Acessibilidade: letra ajustável, alto contraste, leitura em voz alta e correção de toque errado
- Registro do primeiro nome, data e horário de acesso, com aviso na tela inicial
- Link para o formulário de opinião

## Como testar

Baixe os arquivos e abra `index.html` no navegador. Não precisa instalar nada.

Ao tocar em "Começar", o nome digitado é gravado na planilha do projeto. Para testar sem gravar, deixe `URL_REGISTRO` vazio em `script.js`.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Telas do site |
| `style.css` | Visual e alto contraste |
| `perguntas.js` | Situações do quiz |
| `script.js` | Funcionamento |
| `registro-planilha.gs` | Código do Google Apps Script que grava os acessos |

As situações são simulações criadas para ensino. O projeto não tem vínculo com a Netflix.
