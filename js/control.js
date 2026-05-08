let contador = 0;
let input = document.getElementById('inputTask');
let btnAdd = document.getElementById('btn-add');
let main = document.getElementById('areaList');

function addTask(){
    //PEGAR O VALOR DIGITADO NO INPUT
    let valorInput = input.value;

    //SE NÃO FOR VAZIO, NEM NULO, NEM DEFINIDO
    if((valorInput !== "") && (valorInput !== null) && (valorInput !== undefined)){

        ++contador;

        let novoItem = `<div id="${contador}" class="item">
            <div onclick="marcarTarefa(${contador})" class="item-icon">
                <span id="icone_${contador}" class="material-symbols-outlined">circle</span>
            </div>


            <div onclick="marcarTarefa(${contador})" class="item-name">
                ${valorInput}
            </div>

            <div class="item-bottom">
                <button onclick="deletar(${contador})" class="delete"><span class="material-symbols-outlined">delete</span>Deletar</button>
            </div>
        </div>`;
        //ADICIONAR NOVO ITEM NO MAIN
        main.innerHTML += novoItem;

        //ZERAR OS CAMPINHOS
        input.value = "";
        input.focus();

    }
}

function deletar(id){
    let tarefa = document.getElementById(id);
    tarefa.remove();
}

function marcarTarefa(id){
    let item = document.getElementById(id);
    let icone = document.getElementById('icone_' + id);

    item.classList.toggle('clicado');

    if(item.classList.contains('clicado')){
        icone.textContent = 'check_circle';
        icone.classList.add('check');

        item.parentNode.appendChild(item);

    } else {
        icone.textContent = 'circle';
        icone.classList.remove('check');
    }
}


input.addEventListener("keyup", function(event){
    //SE TECLOU ENTER (Tecla N°13)
    if(event.key === "Enter"){
        event.preventDefault();
        btnAdd.click();
    }
});