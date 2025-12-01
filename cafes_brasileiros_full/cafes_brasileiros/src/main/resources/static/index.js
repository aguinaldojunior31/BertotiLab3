const apiUrl = 'http://localhost:8080/coffees';

const inputId = document.getElementById('coffeeId');
const inputName = document.getElementById('coffeeName');
const inputRegion = document.getElementById('coffeeRegion');

const submitBtn = document.getElementById('submitBtn');
const clearBtn = document.getElementById('clearBtn');
const listEl = document.getElementById('coffeeList');
const filterInput = document.getElementById('filterInput');

let editingId = null;
let cafesCarregados = [];

function carregarCafes() {
    axios.get(apiUrl)
        .then(response => {
            cafesCarregados = response.data;
            renderizarLista();
        })
        .catch(error => {
            console.error('Erro ao carregar cafés', error);
            alert('Erro ao carregar cafés. Veja o console.');
        });
}

function renderizarLista() {
    const termo = (filterInput.value || '').toLowerCase().trim();

    listEl.innerHTML = '';

    const filtrados = cafesCarregados.filter(cafe => {
        if (!termo) return true;
        const nome = (cafe.name || '').toLowerCase();
        const regiao = (cafe.region || '').toLowerCase();
        return nome.includes(termo) || regiao.includes(termo);
    });

    if (filtrados.length === 0) {
        const vazio = document.createElement('li');
        vazio.className = 'coffee-empty';
        vazio.textContent = 'Nenhum café encontrado com esse filtro.';
        listEl.appendChild(vazio);
        return;
    }

    filtrados.forEach(cafe => {
        const li = document.createElement('li');
        li.className = 'coffee-item';

        const info = document.createElement('div');
        info.className = 'coffee-info';

        const nomeEl = document.createElement('strong');
        nomeEl.textContent = cafe.name;

        const meta = document.createElement('div');
        meta.className = 'coffee-meta';

        const badge = document.createElement('span');
        badge.className = 'coffee-region-badge';
        badge.textContent = cafe.region || 'Brasil';

        const idEl = document.createElement('small');
        idEl.textContent = cafe.id;

        meta.appendChild(badge);
        meta.appendChild(idEl);

        info.appendChild(nomeEl);
        info.appendChild(meta);

        const actions = document.createElement('div');
        actions.className = 'coffee-actions';

        const btnEdit = document.createElement('button');
        btnEdit.textContent = 'Editar';
        btnEdit.onclick = () => preencherFormulario(cafe);

        const btnDelete = document.createElement('button');
        btnDelete.textContent = 'Excluir';
        btnDelete.className = 'btn-delete';
        btnDelete.onclick = () => deletarCafe(cafe.id);

        actions.appendChild(btnEdit);
        actions.appendChild(btnDelete);

        li.appendChild(info);
        li.appendChild(actions);
        listEl.appendChild(li);
    });
}

function limparFormulario() {
    editingId = null;
    inputId.value = '';
    inputName.value = '';
    inputRegion.value = '';
    submitBtn.textContent = 'Salvar';
}

function preencherFormulario(cafe) {
    editingId = cafe.id;
    inputId.value = cafe.id;
    inputName.value = cafe.name;
    inputRegion.value = cafe.region || '';
    submitBtn.textContent = 'Atualizar';
}

function salvarCafe() {
    const id = inputId.value.trim();
    const name = inputName.value.trim();
    const region = inputRegion.value.trim();

    if (!name) {
        alert('Informe o nome do café.');
        return;
    }

    const payload = { id, name, region };

    if (editingId) {
        axios.put(`${apiUrl}/${editingId}`, { name, region })
            .then(() => {
                limparFormulario();
                carregarCafes();
            })
            .catch(error => {
                console.error('Erro ao atualizar café', error);
                alert('Erro ao atualizar café.');
            });
    } else {
        axios.post(apiUrl, payload)
            .then(() => {
                limparFormulario();
                carregarCafes();
            })
            .catch(error => {
                console.error('Erro ao adicionar café', error);
                alert('Erro ao adicionar café.');
            });
    }
}

function deletarCafe(id) {
    if (!confirm('Tem certeza que deseja excluir este café?')) {
        return;
    }

    axios.delete(`${apiUrl}/${id}`)
        .then(() => {
            carregarCafes();
        })
        .catch(error => {
            console.error('Erro ao deletar café', error);
            alert('Erro ao deletar café.');
        });
}

submitBtn.addEventListener('click', salvarCafe);
clearBtn.addEventListener('click', limparFormulario);
filterInput.addEventListener('input', renderizarLista);

document.addEventListener('DOMContentLoaded', carregarCafes);
