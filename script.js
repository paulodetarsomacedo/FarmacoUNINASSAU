const LOGO_PATH = "uninassau-logo.jpg";
let logoDataUrl = null;

function loadLogoDataUrl() {
  return new Promise((resolve) => {
    if (logoDataUrl) return resolve(logoDataUrl);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        logoDataUrl = canvas.toDataURL('image/jpeg', 0.96);
        resolve(logoDataUrl);
      } catch (error) {
        console.error('Erro ao converter logo:', error);
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = LOGO_PATH;
  });
}

const BULAS = {
  'Analgésicos': [
    {
      nome: 'Dipirona monoidratada',
      principioAtivo: 'Dipirona monoidratada',
      nomeComercial: 'Novalgina / equivalentes',
      fonte: 'ANVISA',
      url: 'https://consultas.anvisa.gov.br/api/consulta/medicamentos/arquivo/bula/parecer/11394737?authorization='
    },
    {
      nome: 'Paracetamol',
      principioAtivo: 'Paracetamol',
      nomeComercial: 'Tylenol / equivalentes',
      fonte: 'EMS',
      url: 'https://www.ems.com.br/arquivos/produtos/bulas/bula_paracetamol_10245_1077.pdf'
    }
  ],
  'Anti-inflamatórios': [
    {
      nome: 'Ibuprofeno',
      principioAtivo: 'Ibuprofeno',
      nomeComercial: 'Alivium / Advil / equivalentes',
      fonte: 'EMS',
      url: 'https://www.ems.com.br/arquivos/produtos/bulas/bula_ibuprofeno_10234_1075.pdf'
    },
    {
      nome: 'Nimesulida',
      principioAtivo: 'Nimesulida',
      nomeComercial: 'Nisulid / equivalentes',
      fonte: 'EMS',
      url: 'https://www.ems.com.br/arquivos/produtos/bulas/bula_nimesulida_10472_1010.pdf'
    },
    {
      nome: 'Cetorolaco de trometamol',
      principioAtivo: 'Cetorolaco de trometamol',
      nomeComercial: 'Toragesic / equivalentes',
      fonte: 'EMS',
      url: 'https://www.ems.com.br/arquivos/produtos/bulas/bula_cetorolaco_trometamol_10310_1010.pdf'
    }
  ],
  'Antibióticos': [
    {
      nome: 'Amoxicilina',
      principioAtivo: 'Amoxicilina',
      nomeComercial: 'Amoxicilina Aché / equivalentes',
      fonte: 'Aché',
      url: 'https://www.ache.com.br/wp-content/uploads/application/pdf/bula-paciente-amoxicilina-500mg.pdf'
    },
    {
      nome: 'Amoxicilina + clavulanato de potássio',
      principioAtivo: 'Amoxicilina + clavulanato de potássio',
      nomeComercial: 'Formulações equivalentes',
      fonte: 'Novartis',
      url: 'https://portal.novartis.com.br/medicamentos/wp-content/uploads/2022/11/Bula-AMOXICILINA-CLAVULANATO-DE-POTASSIO-Comprimido-revestido-Paciente.pdf'
    },
    {
      nome: 'Azitromicina',
      principioAtivo: 'Azitromicina di-hidratada',
      nomeComercial: 'Azitromicina EMS / equivalentes',
      fonte: 'EMS',
      url: 'https://www.ems.com.br/arquivos/produtos/bulas/bula_azitromicina_10024_1184.pdf'
    },
    {
      nome: 'Clindamicina',
      principioAtivo: 'Cloridrato de clindamicina',
      nomeComercial: 'Clindamicina EMS / equivalentes',
      fonte: 'Consulta Remédios / EMS',
      url: 'https://uploads.consultaremedios.com.br/drug_leaflet/pro/Bula-Cloridrato-de-Clindamicina-EMS-Profissional-Consulta-Remedios.pdf'
    }
  ],
  'Anestésicos locais': [
    {
      nome: 'Lidocaína 2% com epinefrina',
      principioAtivo: 'Cloridrato de lidocaína + epinefrina',
      nomeComercial: 'Alphacaine',
      fonte: 'DFL',
      url: 'https://www.dfl.com.br/bulas/alphacaine/portugues.pdf'
    },
    {
      nome: 'Articaína 4% com epinefrina',
      principioAtivo: 'Cloridrato de articaína + epinefrina',
      nomeComercial: 'Articaine',
      fonte: 'DFL',
      url: 'https://www.dfl.com.br/bulas/articaine/portugues.pdf'
    }
  ],
  'Corticoides': [
    {
      nome: 'Dexametasona',
      principioAtivo: 'Dexametasona',
      nomeComercial: 'Dexametasona EMS / equivalentes',
      fonte: 'EMS',
      url: 'https://www.ems.com.br/arquivos/produtos/bulas/bula_dexametasona_10482_1010.pdf'
    },
    {
      nome: 'Prednisona',
      principioAtivo: 'Prednisona',
      nomeComercial: 'Prednisona EMS / equivalentes',
      fonte: 'Consulta Remédios / EMS',
      url: 'https://uploads.consultaremedios.com.br/drug_leaflet/pro/Bula-Prednisona-EMS-Profissional-Consulta-Remedios.pdf'
    }
  ]
};

const STORAGE_KEY = 'uninassau_farmacologia_v2';
const categoryNames = Object.keys(BULAS);
const container = document.getElementById('medicamentosContainer');
const template = document.getElementById('medicamentoTemplate');
const linksBulas = document.getElementById('linksBulas');
const btnAddMedicamento = document.getElementById('btnAddMedicamento');
const btnGerarPdf = document.getElementById('btnGerarPdf');
const btnLimpar = document.getElementById('btnLimpar');
const contadorCards = document.getElementById('contadorCards');
const progressFill = document.getElementById('progressFill');

const metaIds = [
  'professor', 'disciplina', 'curso', 'instituicao', 'aluno', 'matricula', 'turma', 'dataRelatorio',
  'observacoesFinais', 'avaliacaoProfessor'
];

document.getElementById('dataRelatorio').value = new Date().toISOString().split('T')[0];

function escapeHtml(text = '') {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function createOptions(select, items, labelKey = 'nome') {
  select.innerHTML = items.map((item, index) => {
    const value = typeof item === 'string' ? item : item[labelKey];
    const text = typeof item === 'string' ? item : item[labelKey];
    return `<option value="${escapeHtml(value)}" ${index === 0 ? 'selected' : ''}>${escapeHtml(text)}</option>`;
  }).join('');
}

function buildSidebarLinks() {
  const all = [];
  categoryNames.forEach(cat => BULAS[cat].forEach(item => all.push({ ...item, categoria: cat })));
  linksBulas.innerHTML = all.map(item => `
    <div class="link-item">
      <strong>${escapeHtml(item.nome)}</strong>
      <small>${escapeHtml(item.categoria)} • Fonte: ${escapeHtml(item.fonte)}</small>
      <a href="${item.url}" target="_blank" rel="noopener noreferrer">Abrir bula em PDF</a>
    </div>
  `).join('');
}

function updateMedicationOptions(card, preserveCurrent = false) {
  const categoria = card.querySelector('.categoria').value;
  const select = card.querySelector('.medicamento-select');
  const current = preserveCurrent ? select.value : null;
  const options = BULAS[categoria] || [];
  createOptions(select, options);
  if (current && options.some(item => item.nome === current)) {
    select.value = current;
  }
  applyMedicationPreset(card);
}

function applyMedicationPreset(card) {
  const categoria = card.querySelector('.categoria').value;
  const medName = card.querySelector('.medicamento-select').value;
  const med = (BULAS[categoria] || []).find(item => item.nome === medName);
  if (!med) return;

  const principioAtivo = card.querySelector('.principioAtivo');
  const nomeComercial = card.querySelector('.nomeComercial');

  if (!principioAtivo.value.trim()) principioAtivo.value = med.principioAtivo || '';
  if (!nomeComercial.value.trim()) nomeComercial.value = med.nomeComercial || '';

  card.querySelector('.link-holder').innerHTML = `
    <div class="link-row">
      <strong>Bula-base:</strong>
      <a href="${med.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(med.nome)} — abrir PDF</a>
      <span class="link-note">Fonte: ${escapeHtml(med.fonte)}</span>
    </div>
  `;
}

function getCardFields(card) {
  return [
    '.categoria', '.medicamento-select', '.principioAtivo', '.nomeComercial', '.doses', '.vias',
    '.posologiaAdulta', '.posologiaInfantil', '.absorcao', '.meiaVida', '.tempoAcao',
    '.efeitosAdversos', '.mecanismoAcao'
  ].map(selector => card.querySelector(selector));
}

function bindCardEvents(card) {
  const categoriaSelect = card.querySelector('.categoria');
  const medicamentoSelect = card.querySelector('.medicamento-select');

  categoriaSelect.addEventListener('change', () => {
    updateMedicationOptions(card);
    saveState();
  });

  medicamentoSelect.addEventListener('change', () => {
    card.querySelector('.principioAtivo').value = '';
    card.querySelector('.nomeComercial').value = '';
    applyMedicationPreset(card);
    saveState();
  });

  card.querySelector('.btn-remove').addEventListener('click', () => {
    card.remove();
    updateIndexes();
    updateProgress();
    saveState();
  });

  getCardFields(card).forEach(field => {
    field.addEventListener('input', () => {
      updateProgress();
      saveState();
    });
    field.addEventListener('change', saveState);
  });
}

function fillCardData(card, data = {}) {
  const categoriaSelect = card.querySelector('.categoria');
  createOptions(categoriaSelect, categoryNames);
  categoriaSelect.value = data.categoria && categoryNames.includes(data.categoria) ? data.categoria : categoryNames[0];
  updateMedicationOptions(card);

  const medOptions = BULAS[categoriaSelect.value] || [];
  const medSelect = card.querySelector('.medicamento-select');
  if (data.medicamento && medOptions.some(item => item.nome === data.medicamento)) {
    medSelect.value = data.medicamento;
  }
  applyMedicationPreset(card);

  card.querySelector('.principioAtivo').value = data.principioAtivo || card.querySelector('.principioAtivo').value || '';
  card.querySelector('.nomeComercial').value = data.nomeComercial || card.querySelector('.nomeComercial').value || '';
  card.querySelector('.doses').value = data.doses || '';
  card.querySelector('.vias').value = data.vias || '';
  card.querySelector('.posologiaAdulta').value = data.posologiaAdulta || '';
  card.querySelector('.posologiaInfantil').value = data.posologiaInfantil || '';
  card.querySelector('.absorcao').value = data.absorcao || '';
  card.querySelector('.meiaVida').value = data.meiaVida || '';
  card.querySelector('.tempoAcao').value = data.tempoAcao || '';
  card.querySelector('.efeitosAdversos').value = data.efeitosAdversos || '';
  card.querySelector('.mecanismoAcao').value = data.mecanismoAcao || '';
}

function addCard(data = null) {
  const fragment = template.content.cloneNode(true);
  const card = fragment.querySelector('.med-card');
  fillCardData(card, data || {});
  bindCardEvents(card);
  container.appendChild(card);
  updateIndexes();
  updateProgress();
  return card;
}

function updateIndexes() {
  [...container.querySelectorAll('.med-card')].forEach((card, index) => {
    card.querySelector('.card-index').textContent = `#${index + 1}`;
  });
}

function getActivityMeta() {
  return {
    professor: document.getElementById('professor').value.trim(),
    disciplina: document.getElementById('disciplina').value.trim(),
    curso: document.getElementById('curso').value.trim(),
    instituicao: document.getElementById('instituicao').value.trim(),
    aluno: document.getElementById('aluno').value.trim(),
    matricula: document.getElementById('matricula').value.trim(),
    turma: document.getElementById('turma').value.trim(),
    dataRelatorio: document.getElementById('dataRelatorio').value.trim(),
    observacoesFinais: document.getElementById('observacoesFinais').value.trim(),
    avaliacaoProfessor: document.getElementById('avaliacaoProfessor').value.trim()
  };
}

function getCardsData() {
  return [...container.querySelectorAll('.med-card')].map(card => ({
    categoria: card.querySelector('.categoria').value,
    medicamento: card.querySelector('.medicamento-select').value,
    principioAtivo: card.querySelector('.principioAtivo').value.trim(),
    nomeComercial: card.querySelector('.nomeComercial').value.trim(),
    doses: card.querySelector('.doses').value.trim(),
    vias: card.querySelector('.vias').value.trim(),
    posologiaAdulta: card.querySelector('.posologiaAdulta').value.trim(),
    posologiaInfantil: card.querySelector('.posologiaInfantil').value.trim(),
    absorcao: card.querySelector('.absorcao').value.trim(),
    meiaVida: card.querySelector('.meiaVida').value.trim(),
    tempoAcao: card.querySelector('.tempoAcao').value.trim(),
    efeitosAdversos: card.querySelector('.efeitosAdversos').value.trim(),
    mecanismoAcao: card.querySelector('.mecanismoAcao').value.trim(),
    link: (() => {
      const cat = card.querySelector('.categoria').value;
      const med = card.querySelector('.medicamento-select').value;
      return (BULAS[cat] || []).find(item => item.nome === med)?.url || '';
    })()
  }));
}

function countCompletedCards() {
  const cards = getCardsData();
  return cards.filter(item => (
    item.medicamento || item.principioAtivo || item.nomeComercial || item.doses || item.vias ||
    item.posologiaAdulta || item.posologiaInfantil || item.absorcao || item.meiaVida || item.tempoAcao ||
    item.efeitosAdversos || item.mecanismoAcao
  )).length;
}

function updateProgress() {
  const completed = Math.min(countCompletedCards(), 4);
  contadorCards.textContent = `${completed}/4`;
  progressFill.style.width = `${(completed / 4) * 100}%`;
}

function saveState() {
  const payload = {
    meta: getActivityMeta(),
    cards: getCardsData()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function restoreState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return false;
  try {
    const state = JSON.parse(raw);
    if (state?.meta) {
      metaIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && state.meta[id] !== undefined) el.value = state.meta[id];
      });
    }
    container.innerHTML = '';
    if (Array.isArray(state?.cards) && state.cards.length) {
      state.cards.forEach(card => addCard(card));
    } else {
      for (let i = 0; i < 4; i++) addCard();
    }
    updateProgress();
    return true;
  } catch (error) {
    console.error('Erro ao restaurar estado:', error);
    return false;
  }
}

function cleanAll() {
  if (!confirm('Deseja limpar todos os campos da atividade?')) return;
  localStorage.removeItem(STORAGE_KEY);
  metaIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === 'professor') el.value = 'Prof. de Farmacologia';
    else if (id === 'disciplina') el.value = 'Farmacologia aplicada à Odontologia';
    else if (id === 'curso') el.value = 'Odontologia';
    else if (id === 'instituicao') el.value = 'UNINASSAU';
    else if (id === 'dataRelatorio') el.value = new Date().toISOString().split('T')[0];
    else el.value = '';
  });
  container.innerHTML = '';
  for (let i = 0; i < 4; i++) addCard();
  updateProgress();
}

function splitText(doc, text, width) {
  return doc.splitTextToSize(text || '—', width);
}

function ensureSpace(doc, y, needed, headerText = '') {
  if (y + needed <= 278) return y;
  doc.addPage();
  if (headerText) {
    doc.setFillColor(15, 27, 56);
    doc.rect(0, 0, 210, 18, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(headerText, 14, 11.5);
    doc.setTextColor(35, 41, 58);
  }
  return 26;
}

function addLabeledBlock(doc, y, label, value, headerText) {
  const marginLeft = 16;
  const labelWidth = 178;
  y = ensureSpace(doc, y, 14, headerText);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.8);
  doc.text(label, marginLeft, y);
  doc.setFont('helvetica', 'normal');
  const lines = splitText(doc, value || '—', labelWidth);
  let cursor = y + 5;
  lines.forEach(line => {
    cursor = ensureSpace(doc, cursor, 7, headerText);
    doc.text(line, marginLeft, cursor);
    cursor += 5.1;
  });
  return cursor + 2;
}

async function drawCover(doc, meta, total) {
  doc.setFillColor(10, 23, 52);
  doc.rect(0, 0, 210, 297, 'F');

  const logo = await loadLogoDataUrl();
  doc.setFillColor(41, 103, 255);
  doc.roundedRect(15, 18, 180, 22, 6, 6, 'F');
  if (logo) {
    doc.addImage(logo, 'JPEG', 20, 20.5, 16, 16);
  }
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(meta.instituicao || 'UNINASSAU', 40, 32);

  doc.setFontSize(24);
  doc.text('Relatório de Farmacologia', 20, 66);
  doc.setFontSize(12);
  doc.text('Curso de Odontologia • UNINASSAU', 20, 56);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.text('Atividade de farmacocinética e vias de administração', 20, 77);

  doc.setDrawColor(255, 255, 255, 0.15);
  doc.setFillColor(255,255,255);
  doc.setGState?.(new doc.GState({ opacity: 0.08 }));
  doc.roundedRect(20, 95, 170, 94, 10, 10, 'F');
  if (doc.setGState) doc.setGState(new doc.GState({ opacity: 1 }));

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Identificação acadêmica', 28, 111);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  const coverLines = [
    `Aluno(a): ${meta.aluno || '—'}`,
    `Matrícula: ${meta.matricula || '—'}`,
    `Curso: ${meta.curso || '—'}`,
    `Disciplina: ${meta.disciplina || '—'}`,
    `Professor(a): ${meta.professor || '—'}`,
    `Turma: ${meta.turma || '—'}`,
    `Data: ${meta.dataRelatorio || '—'}`,
    `Total de fármacos descritos: ${total}`
  ];
  let y = 124;
  coverLines.forEach(line => {
    doc.text(line, 28, y);
    y += 10;
  });

  doc.setFontSize(10.5);
  doc.text('Curso de Odontologia • Aplicação acadêmica em farmacologia', 20, 272);
  doc.text('Documento gerado automaticamente pelo app UNINASSAU.', 20, 280);
}

async function gerarPdf() {
  const meta = getActivityMeta();
  const dados = getCardsData();

  if (!meta.aluno) {
    alert('Preencha o nome do aluno antes de gerar o PDF.');
    return;
  }
  if (dados.length === 0) {
    alert('Adicione pelo menos um fármaco.');
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  await drawCover(doc, meta, dados.length);
  doc.addPage();

  doc.setFillColor(15, 27, 56);
  doc.rect(0, 0, 210, 24, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Desenvolvimento farmacológico', 14, 14.5);

  doc.setTextColor(35, 41, 58);
  let y = 34;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  [
    `Instituição: ${meta.instituicao || '—'}`,
    `Aluno(a): ${meta.aluno || '—'}`,
    `Professor(a): ${meta.professor || '—'}`,
    `Data: ${meta.dataRelatorio || '—'}`
  ].forEach(line => {
    doc.text(line, 14, y);
    y += 6;
  });

  y += 4;
  dados.forEach((item, index) => {
    y = ensureSpace(doc, y, 52, 'Desenvolvimento farmacológico');
    doc.setDrawColor(210, 218, 235);
    doc.setFillColor(244, 247, 252);
    doc.roundedRect(12, y - 6, 186, 10, 3, 3, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.8);
    doc.text(`Fármaco ${index + 1}: ${item.medicamento || 'Não informado'}`, 16, y);
    y += 10;

    y = addLabeledBlock(doc, y, 'Categoria', item.categoria, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Princípio ativo', item.principioAtivo, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Nome comercial', item.nomeComercial, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Doses / apresentações', item.doses, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Vias de administração', item.vias, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Posologia adulta', item.posologiaAdulta, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Posologia infantil', item.posologiaInfantil, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Absorção', item.absorcao, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Meia-vida', item.meiaVida, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Tempo de ação', item.tempoAcao, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Efeitos adversos', item.efeitosAdversos, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Mecanismo de ação detalhado', item.mecanismoAcao, 'Desenvolvimento farmacológico');
    y = addLabeledBlock(doc, y, 'Bula de referência', item.link, 'Desenvolvimento farmacológico');
    y += 5;
  });

  y = ensureSpace(doc, y, 50, 'Desenvolvimento farmacológico');
  doc.setDrawColor(210, 218, 235);
  doc.setFillColor(248, 250, 254);
  doc.roundedRect(12, y - 4, 186, 14, 4, 4, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.6);
  doc.text('Fechamento da atividade', 16, y + 4.5);
  y += 16;
  y = addLabeledBlock(doc, y, 'Observações finais do aluno', meta.observacoesFinais, 'Desenvolvimento farmacológico');
  y = addLabeledBlock(doc, y, 'Nota / avaliação do professor', meta.avaliacaoProfessor, 'Desenvolvimento farmacológico');

  const safeName = meta.aluno
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '') || 'aluno';

  doc.save(`relatorio_farmacologia_${safeName}.pdf`);
}

metaIds.forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', saveState);
  el.addEventListener('change', saveState);
});

btnAddMedicamento.addEventListener('click', () => {
  addCard();
  saveState();
});
btnGerarPdf.addEventListener('click', gerarPdf);
btnLimpar.addEventListener('click', cleanAll);

loadLogoDataUrl();
buildSidebarLinks();
if (!restoreState()) {
  for (let i = 0; i < 4; i++) addCard();
}
updateProgress();
