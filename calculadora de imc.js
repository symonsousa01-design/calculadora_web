// Inicialização
document.addEventListener("DOMContentLoaded", () => {
    carregarHistorico();
});

// Calcular IMC
function calcularIMC() {
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);
    let resultado = document.getElementById("resultado");

    if (!peso || !altura || peso <= 0 || altura <= 0) {
        resultado.className = "alert alert-danger mt-3";
        resultado.innerText = "Preencha os campos corretamente!";
        return;
    }

    let imc = peso / (altura * altura);
    let texto = "";
    let cor = "";

    if (imc < 18.5) { texto = "Abaixo do peso"; cor="alert-warning";}
    else if (imc < 25) { texto = "Peso normal"; cor="alert-success";}
    else if (imc < 30) { texto = "Sobrepeso"; cor="alert-warning";}
    else if (imc < 35) { texto = "Obesidade Grau I"; cor="alert-danger";}
    else if (imc < 40) { texto = "Obesidade Grau II"; cor="alert-danger";}
    else { texto = "Obesidade Grau III"; cor="alert-dark"; }

    resultado.className = "alert " + cor + " mt-3";
    resultado.innerText = `IMC: ${imc.toFixed(2)} — ${texto}`;

    salvarHistorico(imc, texto);
    atualizarGrafico();
}

// Histórico
function salvarHistorico(imc, texto) {
    let historico = JSON.parse(localStorage.getItem("historicoIMC")) || [];
    historico.push({ imc: imc.toFixed(2), classificacao: texto, data: new Date().toLocaleString() });
    localStorage.setItem("historicoIMC", JSON.stringify(historico));
    carregarHistorico();
}

function carregarHistorico() {
    let historico = JSON.parse(localStorage.getItem("historicoIMC")) || [];
    let ul = document.getElementById("historico");
    ul.innerHTML = "";
    historico.slice(-5).reverse().forEach(item => {
        let li = document.createElement("li");
        li.className = "list-group-item";
        li.innerText = `${item.data} — IMC: ${item.imc} (${item.classificacao})`;
        ul.appendChild(li);
    });
}

// Limpar campos
function limparCampos() {
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";
}

// Tema escuro
document.getElementById("toggleTema").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Calcular com Enter
document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") calcularIMC();
});

// Gráfico
let ctx = document.getElementById('graficoIMC').getContext('2d');
let grafico = new Chart(ctx, {
    type: 'line',
    data: { labels: [], datasets: [{ label: 'IMC', data: [], borderColor: 'rgba(0,123,255,0.8)', backgroundColor: 'rgba(0,123,255,0.2)' }] },
    options: { scales: { y: { beginAtZero: true } } }
});

function atualizarGrafico() {
    let historico = JSON.parse(localStorage.getItem("historicoIMC")) || [];
    grafico.data.labels = historico.map(h => h.data);
    grafico.data.datasets[0].data = historico.map(h => h.imc);
    grafico.update();
}
atualizarGrafico();
