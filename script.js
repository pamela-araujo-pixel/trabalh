function enviartarefa() {
    let input = document.getElementById("novaTarefa")
    let tarefa = input.value.trim()

    if (tarefa === "") {
        alert("Digite uma tarefa válida!!!")
    }

    let item = document.createElement("li")
    item.innerHTML = `${tarefa} <button onclick="remover(this)">CONCLUÍDA</button>`

    document.getElementById("lista").appendChild(item);

    input.value = ""; // Limpa o campo após adicionar
    input.focus(); // Mantém o cursor no campo

}


function remover(botao) {
    let li = botao.parentElement;
    li.remove();
}

