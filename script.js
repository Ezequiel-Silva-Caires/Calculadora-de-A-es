// Perguntas fundamentais
const perguntas = [
  "Tempo de bolsa maior que 5 anos?",
  "Segmento de listagem nível 2 ou novo mercado?",
  "Tag Along de pelo menos 80%?",
  "Liquidez diária maior que 5 milhões?",
  "A empresa nunca deu prejuízo?",
  "A empresa teve lucro nos últimos 5 anos?",
  "Pagou dividendos nos últimos 5 anos?",
  "Divida liquida/PL é menor que 1?",
  "Divida liquida/EBITDA é menor que 2?",
  "ROE é maior que 10%?",
  "GARG Receita nos últimos 5 anos é maior que 10%?",
  "GARG lucro nos últimos 5 anos é maior que 10%?",
  "Margem liquida é maior que 10%?"
];

const perguntasDiv = document.getElementById("perguntas");

// Exibir perguntas automaticamente
perguntas.forEach((p, i) => {
  perguntasDiv.innerHTML += `
    <div>
      <label>${i + 1}. ${p}</label>
      <input type="radio" name="p${i}" value="sim"> Sim
      <input type="radio" name="p${i}" value="nao"> Não
    </div>
  `;
});

let nota = 0;

// Calcular nota
document.getElementById("calcularNota").addEventListener("click", () => {
  let pontos = 0;
  perguntas.forEach((_, i) => {
    const resp = document.querySelector(`input[name=p${i}]:checked`);
    if (resp && resp.value === "sim") pontos++;
  });

  nota = (pontos / 13) * 10;
  document.getElementById("resultadoNota").innerHTML = `Nota: ${nota.toFixed(2)}/10`;
});

// Calcular preço justo e adicionar à tabela
document.getElementById("calcularGraham").addEventListener("click", () => {
  const codigo = document.getElementById("codigo").value.toUpperCase();
  const preco = parseFloat(document.getElementById("preco").value);
  const vpa = parseFloat(document.getElementById("vpa").value);
  const lpa = parseFloat(document.getElementById("lpa").value);

  if (!codigo || isNaN(preco) || isNaN(vpa) || isNaN(lpa)) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  const precoJusto = Math.sqrt(22.5 * vpa * lpa);
  const rentabilidade = ((precoJusto - preco) / preco) * 100;

  // Mostrar resultado
  document.getElementById("resultadoGraham").innerHTML = `
    Preço Justo: R$ ${precoJusto.toFixed(2)} <br>
    Rentabilidade: ${rentabilidade.toFixed(2)}%
  `;

  // Adicionar linha à tabela
  const tabela = document.querySelector("#tabela tbody");
  tabela.innerHTML += `
    <tr>
      <td>${codigo}</td>
      <td>${nota.toFixed(2)}</td>
      <td>R$ ${preco.toFixed(2)}</td>
      <td>R$ ${precoJusto.toFixed(2)}</td>
      <td>${rentabilidade.toFixed(2)}%</td>
    </tr>
  `;

  // Limpar campos após adicionar
  document.getElementById("codigo").value = "";
  document.getElementById("preco").value = "";
  document.getElementById("vpa").value = "";
  document.getElementById("lpa").value = "";
  document.getElementById("resultadoNota").innerHTML = "";
  document.getElementById("resultadoGraham").innerHTML = "";

  // Limpar seleções das perguntas
  perguntas.forEach((_, i) => {
    const opcoes = document.querySelectorAll(`input[name=p${i}]`);
    opcoes.forEach((input) => (input.checked = false));
  });

  nota = 0;
});
