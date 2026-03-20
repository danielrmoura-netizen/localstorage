/**
 * LISTA DE TAREFAS - SCRIPT MODERNO COM ANIMAÇÕES
 * Funcionalidades: Adicionar, marcar, deletar, limpar
 * Animações: Transições fluidas, efeitos modernos
 * Performance: Otimizado e eficiente
 */

const STORAGE_KEY = 'tarefas_app';
const tarefaInput = document.getElementById('tarefaInput');
const listaTarefas = document.getElementById('listaTarefas');

let tarefas = [];

// ============================================================
// INICIALIZAÇÃO
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  carregarTarefas();
  renderizarTarefas();
  configurarEventos();
  console.log('%c📋 Lista de Tarefas Carregada', 'color: #e0e0e0; font-size: 16px; font-weight: bold;');
});

// ============================================================
// CONFIGURAÇÃO DE EVENTOS
// ============================================================

function configurarEventos() {
  tarefaInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      adicionarTarefa();
    }
  });

  listaTarefas.addEventListener('change', (e) => {
    if (e.target.type === 'checkbox') {
      const id = parseInt(e.target.dataset.id);
      alternarTarefa(id);
    }
  });

  listaTarefas.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      const id = parseInt(e.target.dataset.id);
      deletarTarefa(id);
    }
  });

  tarefaInput.focus();
}

// ============================================================
// FUNÇÕES DE GERENCIAMENTO
// ============================================================

function adicionarTarefa() {
  const texto = tarefaInput.value.trim();

  if (texto === '') {
    mostrarNotificacao('Por favor, digite uma tarefa!', 'warning');
    criarEfeitoShake(tarefaInput);
    tarefaInput.focus();
    return;
  }

  if (texto.length > 200) {
    mostrarNotificacao('A tarefa não pode ter mais de 200 caracteres!', 'warning');
    return;
  }

  if (tarefas.some(t => t.texto.toLowerCase() === texto.toLowerCase())) {
    mostrarNotificacao('Esta tarefa já existe!', 'warning');
    criarEfeitoShake(tarefaInput);
    tarefaInput.focus();
    return;
  }

  const novaTarefa = {
    id: Date.now(),
    texto: texto,
    completa: false,
    dataCriacao: new Date().toLocaleString('pt-BR'),
  };

  tarefas.unshift(novaTarefa);
  salvarTarefas();
  renderizarTarefas();
  tarefaInput.value = '';
  tarefaInput.focus();

  mostrarNotificacao('Tarefa adicionada com sucesso! ✓', 'success');
}

function alternarTarefa(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (tarefa) {
    tarefa.completa = !tarefa.completa;
    salvarTarefas();
    renderizarTarefas();
    
    if (tarefa.completa) {
      mostrarNotificacao('Tarefa concluída! 🎉', 'success');
    }
  }
}

function deletarTarefa(id) {
  const index = tarefas.findIndex(t => t.id === id);
  if (index > -1) {
    const tarefaRemovida = tarefas[index];
    tarefas.splice(index, 1);
    salvarTarefas();
    renderizarTarefas();
    mostrarNotificacao(`Tarefa removida!`, 'info');
  }
}

function limparTarefas() {
  if (tarefas.length === 0) {
    mostrarNotificacao('Não há tarefas para limpar!', 'info');
    return;
  }

  if (confirm('⚠️ Tem certeza que deseja remover TODAS as tarefas?')) {
    const quantidade = tarefas.length;
    tarefas = [];
    salvarTarefas();
    renderizarTarefas();
    mostrarNotificacao(`${quantidade} tarefa(s) removida(s)!`, 'success');
  }
}

// ============================================================
// RENDERIZAÇÃO
// ============================================================

function renderizarTarefas() {
  listaTarefas.innerHTML = '';

  if (tarefas.length === 0) {
    renderizarEstadoVazio();
    return;
  }

  const incompletas = tarefas.filter(t => !t.completa);
  const completas = tarefas.filter(t => t.completa);

  [...incompletas, ...completas].forEach((tarefa, index) => {
    const li = criarElementoTarefa(tarefa);
    listaTarefas.appendChild(li);

    setTimeout(() => {
      li.style.animation = 'slideInLeft 0.5s ease-out';
    }, index * 50);
  });

  atualizarContador();
}

function criarElementoTarefa(tarefa) {
  const li = document.createElement('li');
  li.dataset.id = tarefa.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = tarefa.completa;
  checkbox.dataset.id = tarefa.id;
  checkbox.setAttribute('aria-label', `Marcar "${tarefa.texto}" como ${tarefa.completa ? 'incompleta' : 'completa'}`);

  const span = document.createElement('span');
  span.textContent = tarefa.texto;
  span.title = tarefa.dataCriacao;

  const botaoDeletar = document.createElement('button');
  botaoDeletar.textContent = '🗑️ Deletar';
  botaoDeletar.dataset.id = tarefa.id;
  botaoDeletar.setAttribute('aria-label', `Deletar tarefa "${tarefa.texto}"`);
  botaoDeletar.type = 'button';

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(botaoDeletar);

  return li;
}

function renderizarEstadoVazio() {
  const emptyState = document.createElement('div');
  emptyState.className = 'empty-state';
  emptyState.innerHTML = `
    <div class="empty-state-icon">📝</div>
    <div class="empty-state-text">Nenhuma tarefa ainda</div>
    <div class="empty-state-subtext">Adicione uma tarefa acima para começar!</div>
  `;
  listaTarefas.appendChild(emptyState);
}

function atualizarContador() {
  const total = tarefas.length;
  const completas = tarefas.filter(t => t.completa).length;
  const incompletas = total - completas;

  document.title = incompletas > 0 
    ? `Lista de Tarefas (${incompletas} pendente${incompletas !== 1 ? 's' : ''})` 
    : 'Lista de Tarefas';
}

// ============================================================
// ARMAZENAMENTO
// ============================================================

function salvarTarefas() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
  } catch (erro) {
    console.error('Erro ao salvar tarefas:', erro);
    mostrarNotificacao('Erro ao salvar tarefas!', 'error');
  }
}

function carregarTarefas() {
  try {
    const dados = localStorage.getItem(STORAGE_KEY);
    tarefas = dados ? JSON.parse(dados) : [];
  } catch (erro) {
    console.error('Erro ao carregar tarefas:', erro);
    tarefas = [];
  }
}

// ============================================================
// NOTIFICAÇÕES
// ============================================================

function mostrarNotificacao(mensagem, tipo = 'info') {
  const notificacao = document.createElement('div');
  notificacao.className = `notificacao notificacao-${tipo}`;
  notificacao.textContent = mensagem;

  document.body.appendChild(notificacao);

  setTimeout(() => {
    notificacao.style.animation = 'toastSlideOut 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
    setTimeout(() => notificacao.remove(), 400);
  }, 3000);
}

// ============================================================
// EFEITOS ESPECIAIS
// ============================================================

function criarEfeitoShake(elemento) {
  elemento.style.animation = 'none';
  setTimeout(() => {
    elemento.style.animation = 'shake 0.4s ease-in-out';
  }, 10);
}

// Injetar animações CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-8px); }
    75% { transform: translateX(8px); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;
document.head.appendChild(style);

// ============================================================
// ATALHOS DE TECLADO
// ============================================================

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
    e.preventDefault();
    limparTarefas();
  }

  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    tarefaInput.focus();
  }
});

// ============================================================
// SINCRONIZAÇÃO COM OUTRAS ABAS
// ============================================================

window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY) {
    carregarTarefas();
    renderizarTarefas();
    mostrarNotificacao('Tarefas atualizadas! 🔄', 'info');
  }
});

console.log('%cTarefas carregadas:', 'color: #b0b8d4; font-weight: bold;', tarefas);