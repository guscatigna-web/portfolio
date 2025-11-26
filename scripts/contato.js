const botaoEnviar = document.getElementById("botao-msg");
const inputEmail = document.getElementById("email-contato");
const inputMensagem = document.getElementById("mensagem-contato");

botaoEnviar.addEventListener("click", () => {
  const emailValor = inputEmail.value;
  const msgValor= inputMensagem.value;

  if(emailValor === "" || msgValor === "") {
    alert("Por favor preencha todos os campos!");
    return;
  }

  console.log(`
        Dados recebidos com sucesso!
        E-mail: ${emailValor}
        Mensagem: ${msgValor}
    `);

    alert(`Obrigado! Recebemos sua mensagem.`);

    inputEmail.value = "";
    inputMensagem.value = "";
});