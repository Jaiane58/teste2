import { loginGoogle, escutarAuth, salvarTransacao, carregarTransacoes } from './firebase.js';

let user = null;
let dados = [];

const btnLogin = document.getElementById("btnLogin");
const userBox = document.getElementById("userBox");
const userName = document.getElementById("userName");
const btnAdd = document.getElementById("btnAdd");

btnLogin.addEventListener("click", async () => {
  await loginGoogle();
});

escutarAuth(async (u) => {
  if (u) {
    user = u;

    userBox.classList.remove("hidden");
    userName.innerText = "Olá, " + user.displayName;

    btnLogin.style.display = "none";

    carregar();
  }
});

async function carregar() {
  dados = await carregarTransacoes(user.uid);

  document.getElementById("lista").innerHTML = "";

  dados.forEach(render);
  atualizar();
}

btnAdd.addEventListener("click", adicionar);

async function adicionar() {
  let nome = document.getElementById("nome").value;
  let valor = parseFloat(document.getElementById("valor").value);

  if (!nome || isNaN(valor)) {
    alert("Preencha corretamente");
    return;
  }

  let obj = {
    nome,
    valor,
    data: new Date().toLocaleDateString()
  };

  await salvarTransacao(user.uid, obj);

  dados.push(obj);
  render(obj);
  atualizar();
}

function render(d) {
  let div = document.createElement("div");
  div.className = "item";

  div.innerHTML = `
    <strong>${d.nome}</strong><br>
    <small>${d.data}</small><br>
    <b>R$ ${d.valor}</b>
  `;

  document.getElementById("lista").appendChild(div);
}

function atualizar() {
  let receita = 0;
  let despesa = 0;

  dados.forEach(d => {
    if (d.valor > 0) receita += d.valor;
    else despesa += d.valor;
  });

  let saldo = receita + despesa;

  document.getElementById("receita").innerText = receita.toFixed(2);
  document.getElementById("despesa").innerText = despesa.toFixed(2);
  document.getElementById("saldo").innerText = saldo.toFixed(2);
}