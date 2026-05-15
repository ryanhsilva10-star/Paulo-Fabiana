let nomes = [];
let medias = [];
let cores = [];

let ctx = document.getElementById("grafico");
let grafico = new Chart(ctx, {
    type: "bar",
    data: {
        labels: nomes,
        datasets: [{
            label: "Média do Aluno",
            data: medias,
            backgroundColor: cores, 
            borderWidth: 1
        }]
    },
    options: {
        scales: { y: { beginAtZero: true, max: 10 } }
    }
});

document.getElementById("formAluno").addEventListener("submit", function(event) {
    event.preventDefault(); 

    let nome = document.getElementById("nome").value;
    let n1 = Number(document.getElementById("nota1").value);
    let n2 = Number(document.getElementById("nota2").value);
    let n3 = Number(document.getElementById("nota3").value);
    let n4 = Number(document.getElementById("nota3").value);

    let mediaFinal = (n1 + n2 + n3 + n4) / 4;

    let situacao = "";
    let corBarra = "";

    if (mediaFinal >= 7) {
        situacao = "Aprovado";
        corBarra = "green"; 
    } else if (mediaFinal >= 5) {
        situacao = "Recuperação";
        corBarra = "orange"; 
    } else {
        situacao = "Reprovado";
        corBarra = "red"; 
    }

    // Adiciona aos arrays
    nomes.push(nome);
    medias.push(mediaFinal.toFixed(1));
    cores.push(corBarra);

    renderizarTabela(); // Chamamos uma função para desenhar a tabela
    grafico.update();
    document.getElementById("formAluno").reset();
});

// FUNÇÃO PARA RENDERIZAR A TABELA
function renderizarTabela() {
    let tabela = document.getElementById("corpoTabela");
    tabela.innerHTML = ""; // Limpa a tabela antes de desenhar para não duplicar

    nomes.forEach((nome, i) => {
        tabela.innerHTML += `
            <tr>
                <td>${nome}</td>
                <td>${medias[i]}</td>
                <td style="color: ${cores[i]}"><b>${medias[i] >= 7 ? "Aprovado" : medias[i] >= 5 ? "Recuperação" : "Reprovado"}</b></td>
                <td>
                    <button onclick="deletarAluno(${i})" style="color: red; cursor: pointer;">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}

// FUNÇÃO PARA DELETAR
function deletarAluno(index) {
    // 1. Remove dos arrays usando splice
    nomes.splice(index, 1);
    medias.splice(index, 1);
    cores.splice(index, 1);

    // 2. Atualiza a interface
    renderizarTabela();
    grafico.update();
}