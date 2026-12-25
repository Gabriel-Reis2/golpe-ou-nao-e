// Código para colar no Apps Script da planilha (Extensões > Apps Script).
// Recebe o nome enviado pelo site e grava: nome, data e horário do acesso.

const FUSO = "America/Sao_Paulo";

function doPost(e) {
  // Aceita só letras, espaço, hífen e apóstrofo, com até 30 caracteres
  const recebido = (e && e.parameter && e.parameter.nome) || "";
  const nome = recebido.replace(/[^\p{L}\p{M} '-]/gu, "").replace(/^[\s'-]+/, "").trim().slice(0, 30);
  if (!nome) return ContentService.createTextOutput("nome vazio");

  // A trava evita que dois acessos ao mesmo tempo se misturem
  const trava = LockService.getScriptLock();
  trava.waitLock(10000);
  try {
    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    const aba = planilha.getSheetByName("Acessos") || planilha.insertSheet("Acessos");
    if (aba.getLastRow() === 0) aba.appendRow(["Nome", "Data", "Horário"]);

    const agora = new Date();
    aba.appendRow([
      nome,
      Utilities.formatDate(agora, FUSO, "dd/MM/yyyy"),
      Utilities.formatDate(agora, FUSO, "HH:mm:ss")
    ]);
  } finally {
    trava.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

// Aparece ao abrir o endereço no navegador: serve para conferir se está no ar
function doGet() {
  return ContentService.createTextOutput("Registro funcionando.");
}
