const nome = prompt("Qual o seu nome:");
const div = document.getElementById("Nome");

var nomeAternativo = "SR."

if(div)
{
    div.innerHTML = `<h6> Seja bem vindo ao meu curriculo  <b> ${nome} </b></h6>`;
}

if(nome === null)
{
    alert("Desculpe, mas você não tem usuário, então chamaremos de SR.");

    div.innerHTML = `<h6>Seja bem vindo ao meu curriculo <b>${nomeAternativo}</b> </h6>`
}

// fazer repetião com tabelas


const btnContrato = document.getElementById("btnContrato");

var ativar = true;

var contador = 0;

btnContrato.addEventListener("click", function() {
    while(ativar)
    {
        alert("Para tirar duvidas, entre em contato com os seguintes caminhos: \n 1. Numero: 15 99844 2055 \n 2. email: freitascosta207@gmail.com \n 3. linkedin");

        contador++;
        if(contador >= 2)
        {
            ativar = false;
        }
    }
})