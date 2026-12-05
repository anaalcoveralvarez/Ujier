let currentQuestions = [];
let timerInterval = null;
let timeRemaining = 1800;
let activeBloqueFilter = 'all';
let userStats = JSON.parse(localStorage.getItem('ujier_stats')) || {
    testsDone: 0,
    scores: [],
    failedIndices: []
};

const MASCOT_PROCEDURES = {
    estudio: {
        badge: "Modo Estudio",
        title: "Procedimiento: Estudiar un tema sin perderte",
        steps: [
            "<strong>Paso 1:</strong> Lee el resumen general del tema para ubicar qué norma o institución toca (CE, Ley 39/2015, LOPDGDD, Estatuto/Reglamento o Protocolo/PRL).",
            "<strong>Paso 2:</strong> Memoriza los 3 datos que más preguntan: plazos/mayorías, órganos competentes y diferencias clave (por ejemplo, alzada vs. reposición, o moción de censura vs. cuestión de confianza).",
            "<strong>Paso 3:</strong> Pulsa <em>Ver resumen ampliado de examen</em> para fijar los matices trampa que suelen poner en las opciones.",
            "<strong>Paso 4:</strong> Haz el test de ese tema justo después y manda los fallos al cuaderno para repasarlos otro día."
        ]
    },
    test: {
        badge: "Estrategia Test (-1/3)",
        title: "Procedimiento: Responder un test tipo oposición",
        steps: [
            "<strong>Paso 1:</strong> Lee el enunciado despacio y subraya palabras clave como <em>siempre</em>, <em>únicamente</em>, <em>mayoría absoluta</em>, <em>1 mes</em> o <em>no</em>.",
            "<strong>Paso 2:</strong> Descarta primero las opciones claramente falsas o contradictorias con la norma.",
            "<strong>Paso 3:</strong> Recuerda que <strong>3 fallos restan 1 acierto</strong> y las preguntas en blanco no restan: si no tienes base para descartar, déjala en blanco.",
            "<strong>Paso 4:</strong> Al corregir, lee la explicación de cada pregunta y repasa los fallos acumulados."
        ]
    },
    camara: {
        badge: "Protocolo y Cámara",
        title: "Procedimiento: Símbolos, precedencias y orden en la Cámara",
        steps: [
            "<strong>Paso 1:</strong> Ubica la norma de referencia: RD 2099/1983 para precedencias generales del Estado, Ley 39/1981 para la bandera de España y Decreto 104/1983 para los símbolos de Castilla y León.",
            "<strong>Paso 2:</strong> Comprueba siempre el lugar preeminente de la bandera de España en edificios públicos y el orden correcto cuando concurren banderas/enseñas.",
            "<strong>Paso 3:</strong> Mantén la discreción, confidencialidad y trato respetuoso en accesos, salas, reparto interno y atención a Procuradores y visitantes."
        ]
    },
    prl: {
        badge: "Seguridad y PRL",
        title: "Procedimiento: Prevención de riesgos del Ujier",
        steps: [
            "<strong>Paso 1:</strong> Si pasas mucho tiempo de pie o sentado, alterna posturas cuando el servicio lo permita y cuida la higiene postural.",
            "<strong>Paso 2:</strong> Al mover cajas, documentos o material, usa carros/medios auxiliares, acerca la carga al cuerpo y evita girar el tronco bruscamente.",
            "<strong>Paso 3:</strong> Mantén pasillos, puertas y vías de evacuación despejados, actúa según el plan de emergencia y aplica respeto y prevención frente a violencia o acoso."
        ]
    }
};

const MASCOT_ORDER = ["estudio", "test", "camara", "prl"];
let mascotProcKey = "estudio";
let mascotStepIdx = 0;
let mascotOpen = true;

document.addEventListener('DOMContentLoaded', () => {
    renderTemario();
    renderTestsSelector();
    updateDashboardStats();
    renderFallos();
    renderMascot();
});

function toggleMascotBubble() {
    mascotOpen = !mascotOpen;
    const bubble = document.getElementById('mascot-bubble');
    if (bubble) {
        bubble.classList.toggle('hidden', !mascotOpen);
    }
}

function setMascotProcedure(key) {
    if (!MASCOT_PROCEDURES[key]) return;
    mascotProcKey = key;
    mascotStepIdx = 0;
    mascotOpen = true;
    const bubble = document.getElementById('mascot-bubble');
    if (bubble) bubble.classList.remove('hidden');
    renderMascot();
}

function switchMascotProcedure() {
    const idx = MASCOT_ORDER.indexOf(mascotProcKey);
    const nextKey = MASCOT_ORDER[(idx + 1) % MASCOT_ORDER.length];
    setMascotProcedure(nextKey);
}

function nextMascotStep() {
    const proc = MASCOT_PROCEDURES[mascotProcKey];
    mascotStepIdx = (mascotStepIdx + 1) % proc.steps.length;
    renderMascot();
}

function prevMascotStep() {
    const proc = MASCOT_PROCEDURES[mascotProcKey];
    mascotStepIdx = (mascotStepIdx - 1 + proc.steps.length) % proc.steps.length;
    renderMascot();
}

function renderMascot() {
    const proc = MASCOT_PROCEDURES[mascotProcKey];
    const pill = document.getElementById('mascot-mode-pill');
    const counter = document.getElementById('mascot-step-counter');
    const title = document.getElementById('mascot-proc-title');
    const text = document.getElementById('mascot-text');
    const sub = document.getElementById('mascot-fab-sub');

    if (pill) pill.textContent = proc.badge;
    if (counter) counter.textContent = `Paso ${mascotStepIdx + 1}/${proc.steps.length}`;
    if (title) title.textContent = proc.title;
    if (text) text.innerHTML = proc.steps[mascotStepIdx];
    if (sub) sub.textContent = `${proc.badge} · Paso ${mascotStepIdx + 1}/${proc.steps.length}`;
}

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    const activeBtn = document.querySelector(`.nav-btn[data-section="${sectionId}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }

    if (sectionId === 'temario') {
        setMascotProcedure('estudio');
    } else if (sectionId === 'tests' || sectionId === 'simulacro') {
        setMascotProcedure('test');
    }

    if (sectionId === 'fallos') renderFallos();
    if (sectionId === 'dashboard') updateDashboardStats();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateDashboardStats() {
    document.getElementById('stat-total-q').textContent = QUESTIONS_DB.length;
    document.getElementById('stat-done').textContent = userStats.testsDone;
    document.getElementById('stat-fails').textContent = userStats.failedIndices.length;
    document.getElementById('fail-count').textContent = userStats.failedIndices.length;

    if (userStats.scores.length > 0) {
        const sum = userStats.scores.reduce((a, b) => a + b, 0);
        const avg = (sum / userStats.scores.length).toFixed(1);
        document.getElementById('stat-avg').textContent = `${avg} / 10`;
    } else {
        document.getElementById('stat-avg').textContent = '0.0';
    }
}

function filterTemario(bloque, btnEl) {
    activeBloqueFilter = bloque;
    document.querySelectorAll('#temario-filters .filter-btn').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderTemario();
}

function toggleDeepSummary(temaId) {
    const box = document.getElementById(`deep-${temaId}`);
    const btn = document.getElementById(`btn-deep-${temaId}`);
    if (!box || !btn) return;
    const isOpen = box.classList.toggle('open');
    btn.textContent = isOpen ? 'Ocultar resumen ampliado' : 'Ver resumen ampliado de examen';
}

function renderTemario() {
    const container = document.getElementById('temario-list');
    const items = activeBloqueFilter === 'all'
        ? TEMARIO_DATA
        : TEMARIO_DATA.filter(t => t.bloque === activeBloqueFilter);

    container.innerHTML = items.map(tema => `
        <article class="card">
            <div>
                <span class="card-tag">${tema.bloque}</span>
                <h3>Tema ${tema.id} · ${tema.titulo}</h3>
                <p class="card-summary">${tema.resumen}</p>
                <div class="key-points">
                    <strong>Claves que suelen caer</strong>
                    <ul>
                        ${tema.puntosClave.map(p => `<li>${p}</li>`).join('')}
                    </ul>
                </div>
                <div class="deep-summary" id="deep-${tema.id}">
                    <strong>Resumen ampliado:</strong> ${tema.resumenAmpliado}
                </div>
            </div>
            <div class="card-actions">
                <button type="button" class="btn btn-outline-soft" id="btn-deep-${tema.id}" onclick="toggleDeepSummary(${tema.id})">Ver resumen ampliado de examen</button>
                <button type="button" class="btn btn-primary" onclick="startTemaTest(${tema.id})">Practicar Tema ${tema.id}</button>
            </div>
        </article>
    `).join('');
}

function renderTestsSelector() {
    const container = document.getElementById('tests-selector');

    let html = EXAMENES_TIPO.map(ex => {
        const count = QUESTIONS_DB.filter(q => ex.temas.includes(q.tema)).length;
        return `
            <article class="card card-featured">
                <div>
                    <span class="card-tag card-tag-featured">Batería Tipo Examen</span>
                    <h3>${ex.titulo}</h3>
                    <p class="card-summary">${ex.descripcion} (${count} preguntas disponibles)</p>
                </div>
                <button type="button" class="btn btn-primary" onclick="startExamenTipo('${ex.id}')">Iniciar Batería</button>
            </article>
        `;
    }).join('');

    html += TEMARIO_DATA.map(tema => {
        const count = QUESTIONS_DB.filter(q => q.tema === tema.id).length;
        return `
            <article class="card">
                <div>
                    <span class="card-tag">${tema.bloque}</span>
                    <h3>Tema ${tema.id} · ${tema.titulo}</h3>
                    <p class="card-summary">Test específico del tema (${count} preguntas) con explicación detallada.</p>
                </div>
                <button type="button" class="btn btn-primary" onclick="startTemaTest(${tema.id})">Empezar Test (${count})</button>
            </article>
        `;
    }).join('');

    container.innerHTML = html;
}

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function startTemaTest(temaId) {
    const tema = TEMARIO_DATA.find(t => t.id === temaId);
    const questions = QUESTIONS_DB
        .map((q, index) => ({ ...q, originalIndex: index }))
        .filter(q => q.tema === temaId);

    launchQuiz(`Test · Tema ${tema.id}: ${tema.titulo}`, shuffleArray(questions), 15);
}

function startExamenTipo(examenId) {
    const ex = EXAMENES_TIPO.find(e => e.id === examenId);
    if (!ex) return startSimulacro();
    const pool = QUESTIONS_DB
        .map((q, index) => ({ ...q, originalIndex: index }))
        .filter(q => ex.temas.includes(q.tema));
    const selected = shuffleArray(pool).slice(0, ex.limite || 25);
    launchQuiz(ex.titulo, selected, ex.minutos || 25);
}

function startSimulacro() {
    const allQuestions = QUESTIONS_DB.map((q, index) => ({ ...q, originalIndex: index }));
    const selected = shuffleArray(allQuestions).slice(0, 30);
    launchQuiz('Simulacro General · 22 Temas (Cortes de CyL)', selected, 30);
}

function launchQuiz(title, questions, minutes) {
    currentQuestions = questions;
    showSection('simulacro');
    setMascotProcedure('test');

    document.getElementById('quiz-area').classList.remove('hidden');
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('submit-quiz-btn').style.display = 'inline-flex';
    document.getElementById('quiz-title').textContent = title;
    updateProgress();

    const qContainer = document.getElementById('questions-container');
    qContainer.innerHTML = currentQuestions.map((q, idx) => `
        <div class="question-block" id="q-block-${idx}">
            <div class="question-title">${idx + 1}. ${q.pregunta}</div>
            <div class="options-list">
                ${q.opciones.map((opt, optIdx) => `
                    <label class="option-label" id="opt-${idx}-${optIdx}">
                        <input type="radio" name="q_${idx}" value="${optIdx}" onchange="updateProgress()">
                        <span><strong>${String.fromCharCode(65 + optIdx)})</strong> ${opt}</span>
                    </label>
                `).join('')}
            </div>
            <div class="explanation-box" id="exp-${idx}">
                <strong>Explicación:</strong> ${q.explicacion}
            </div>
        </div>
    `).join('');

    startTimer(minutes * 60);
}

function updateProgress() {
    const total = currentQuestions.length;
    let answered = 0;
    for (let i = 0; i < total; i++) {
        if (document.querySelector(`input[name="q_${i}"]:checked`)) {
            answered++;
        }
    }
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
    document.getElementById('quiz-progress').style.width = `${pct}%`;
    document.getElementById('progress-text').textContent = `${answered} de ${total} respondidas`;
    document.getElementById('progress-pct').textContent = `${pct}%`;
}

function startTimer(seconds) {
    clearInterval(timerInterval);
    timeRemaining = seconds;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            gradeQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    document.getElementById('timer').textContent =
        `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function gradeQuiz() {
    clearInterval(timerInterval);
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    currentQuestions.forEach((q, idx) => {
        const selected = document.querySelector(`input[name="q_${idx}"]:checked`);
        const expBox = document.getElementById(`exp-${idx}`);
        expBox.style.display = 'block';

        document.getElementById(`opt-${idx}-${q.correcta}`).classList.add('option-correct');

        if (!selected) {
            blank++;
        } else {
            const val = parseInt(selected.value, 10);
            if (val === q.correcta) {
                correct++;
                userStats.failedIndices = userStats.failedIndices.filter(i => i !== q.originalIndex);
            } else {
                wrong++;
                document.getElementById(`opt-${idx}-${val}`).classList.add('option-wrong');
                if (!userStats.failedIndices.includes(q.originalIndex)) {
                    userStats.failedIndices.push(q.originalIndex);
                }
            }
        }
    });

    const netHits = Math.max(0, correct - (wrong / 3));
    const score10 = currentQuestions.length > 0
        ? ((netHits / currentQuestions.length) * 10).toFixed(2)
        : '0.00';

    userStats.testsDone++;
    userStats.scores.push(parseFloat(score10));
    localStorage.setItem('ujier_stats', JSON.stringify(userStats));

    document.getElementById('final-score').textContent = score10;
    document.getElementById('res-correct').textContent = correct;
    document.getElementById('res-wrong').textContent = wrong;
    document.getElementById('res-blank').textContent = blank;

    const feedback = document.getElementById('res-feedback');
    if (parseFloat(score10) >= 8) {
        feedback.textContent = 'Muy buen nivel. Mantén el ritmo de repaso para asegurar plaza.';
    } else if (parseFloat(score10) >= 5) {
        feedback.textContent = 'Aprobado en escala sobre 10. Repasa los fallos para afinar aún más.';
    } else {
        feedback.textContent = 'Toca reforzar conceptos. Revisa las explicaciones debajo de cada pregunta.';
    }

    document.getElementById('submit-quiz-btn').style.display = 'none';
    document.getElementById('quiz-results').classList.remove('hidden');
    document.getElementById('quiz-results').scrollIntoView({ behavior: 'smooth' });
    updateDashboardStats();
}

function reviewAnswers() {
    document.getElementById('questions-container').scrollIntoView({ behavior: 'smooth' });
}

function renderFallos() {
    const container = document.getElementById('fallos-container');
    if (userStats.failedIndices.length === 0) {
        container.innerHTML = `<div class="card"><p class="card-summary">No tienes preguntas falladas pendientes de repaso.</p></div>`;
        return;
    }

    container.innerHTML = userStats.failedIndices.map((qIdx, i) => {
        const q = QUESTIONS_DB[qIdx];
        if (!q) return '';
        return `
            <div class="question-block">
                <span class="card-tag">Tema ${q.tema}</span>
                <div class="question-title">${i + 1}. ${q.pregunta}</div>
                <p style="color: var(--success); font-weight: 700; margin-bottom: 8px;">
                    Respuesta correcta: ${String.fromCharCode(65 + q.correcta)}) ${q.opciones[q.correcta]}
                </p>
                <div class="explanation-box" style="display: block;">
                    <strong>Explicación:</strong> ${q.explicacion}
                </div>
            </div>
        `;
    }).join('');
}
