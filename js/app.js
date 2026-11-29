// SELEÇAO DE ELEMENTOS
const inptTabuada = document.getElementById("number");
const inptMultiplicador = document.getElementById("multiplicador");
const btnCalcular = document.querySelector(".btn-calcular"); //retornou array

// FUNÇÕES

function multiplicar(valueTabuada, valueMultiplicador) {
  let resultMutiplication = [];
  let valorMutiplication = 0;
  for (let i = 0; i <= valueMultiplicador; i++) {
    valorMutiplication = valueTabuada * i;
    resultMutiplication.push(valorMutiplication);
  }
  return resultMutiplication;
}

function imprimindoResultado(valueTabuada, valueMultiplicador) {
  checkConteiner();

  let arrayResults = multiplicar(valueTabuada, valueMultiplicador);
  console.log(arrayResults);
  for (let i = 0; i < arrayResults.length; i++) {
    document.querySelector(".operador-multiplicador").insertAdjacentHTML(
      "beforeend",
      `<div class="row">
          <div class="valor multiplicado">${valueTabuada} x ${i} =</div>
          <div class="valor resultado">${arrayResults[i]}</div>
        </div>
        
    `,
    );
  }

  const valueSpan = (document.getElementsByTagName("span")[0].innerHTML =
    valueTabuada);
}
function checkConteiner() {
  let conteinerResult = document.getElementsByClassName(
    "operador-multiplicador",
  );
  if (conteinerResult[0].children.length == 1) {
    conteinerResult[0].innerHTML = "";
  }
}

// EVENTOS

btnCalcular.addEventListener("click", (e) => {
  e.preventDefault();
  let valueTabuada = Number(inptTabuada.value);
  let valueMultiplicador = Number(inptMultiplicador.value);
  imprimindoResultado(valueTabuada, valueMultiplicador);
  multiplicar(valueTabuada, valueMultiplicador);
});
