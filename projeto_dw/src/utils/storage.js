export function lerStorage(chave, padrao) {
  const salvo = localStorage.getItem(chave)
  if (salvo) {
    try {
      return JSON.parse(salvo)
    } catch (erro) {
      console.error(`Erro ao ler "${chave}" do localStorage:`, erro)
    }
  }
  return padrao
}

export function gravarStorage(chave, valor) {
  localStorage.setItem(chave, JSON.stringify(valor))
}