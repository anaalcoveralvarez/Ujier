let currentQuestions = [];
let timerInterval = null;
let timeRemaining = 1800; // 30 mins
let userStats = JSON.parse(localStorage.getItem('ujier_stats')) || {
    testsDone: 0,
    scores: [],
    failedIndices: []
};

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    renderTemario();
    renderTestsSelector();
    updateDashboardStats();
    renderFallos();
});

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    
    // Activar botón correspondiente
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(sectionId)) {
            btn.classList.add('active');
        }
    });

    if (sectionId === 'fallos') renderFallos();
    if (sectionId === 'dashboard') updateDashboardStats();
}

function updateDashboardStats() {
    document.getElementById('stat-total-q').textContent = QUESTIONS_DB.length;
    document.getElementById('stat-done').textContent = userStats.testsDone;
    document.getElementById('stat-fails').textContent = userStats.failedIndices.length;
    document.getElementById('fail-count').textContent = userStats.failedIndices.length;

    if (userStats.scores.length > 0) {
        const sum = userStats.scores.reduce((a, b) => a + b, 0);
        const avg = (sum / userStats.scores.length).toFixed(1);
        document.getElementById('stat-avg').textContent = avg + ' / 10';
    } else {
        document.getElementById('stat-avg').textContent = '0.0';
    }
}

function renderTemario() {
    const container = document.getElementById('temario-list');
    container.innerHTML = TEMARIO_DATA.map(tema => `
        <div class="card">
            <div>
                <span class="card-tag">${tema.bloque}</span>
                <h3>${tema.titulo}</h3>
                <p class="card-summary">${tema.resumen}</p>
                <div class="key-points">
                    <strong>Puntos clave examen:</strong>
                    <ul>
                        ${tema.puntosClave.map(p => `<li>${p}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <button class="btn btn-primary" onclick="startTemaTest(${tema.id})">Hacer Test del Tema ${tema.id}</button>
        </div>
    `).join('');
}

function renderTestsSelector() {
    const container = document.getElementById('tests-selector');
    let html = TEMARIO_DATA.map(tema => {
        const count = QUESTIONS_DB.filter(q => q.tema === tema.id).length;
        return `
            <div class="card">
                <div>
                    <span class="card-tag">${tema.bloque}</span>
                    <h3>Test ${tema.titulo}</h3>
                    <p class="card-summary">Batería de ${count} preguntas tipo test sobre este tema específico.</p>
                </div>
                <button class="btn btn-primary" onclick="startTemaTest(${tema.id})">Comenzar Test (${count} preg.)</button>
            </div>
        `;
    }).join('');

    html += `
        <div class="card" style="border-color: var(--primary); background: #fffafa;">
            <div>
                <span class="card-tag" style="background: var(--primary); color: white;">EXAMEN COMPLETO</span>
                <h3>Simulacro General Cortes de CyL</h3>
                <p class="card-summary">Mezcla aleatoria de todos los bloques (ECLAP + Reglamento Cortes + Funciones Ujier) con cronómetro.</p>
            </div>
            <button class="btn btn-primary" onclick="startSimulacro()">Iniciar Simulacro Completo</button>
        </div>
    `;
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
    
    launchQuiz(`Test: ${tema.titulo}`, shuffleArray(questions), 15);
}

function startSimulacro() {
    const allQuestions = QUESTIONS_DB.map((q, index) => ({ ...q, originalIndex: index }));
    const selected = shuffleArray(allQuestions).slice(0, 30);
    launchQuiz("Simulacro Oficial · Oposición Ujier Cortes CyL", selected, 30);
}

function launchQuiz(title, questions, minutes) {
    currentQuestions = questions;
    showSection('simulacro');
    
    document.getElementById('quiz-area').classList.remove('hidden');
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('submit-quiz-btn').style.display = 'inline-block';
    document.getElementById('quiz-title').textContent = title;
    document.getElementById('quiz-progress').style.width = '0%';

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
                <strong>Fundamento / Explicación:</strong> ${q.explicacion}
            </div>
        </div>
    `).join('');

    startTimer(minutes * 60);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgress() {
    const total = currentQuestions.length;
    let answered = 0;
    for (let i = 0; i < total; i++) {
        if (document.querySelector(`input[name="q_${i}"]:checked`)) {
            answered++;
        }
    }
    const pct = (answered / total) * 100;
    document.getElementById('quiz-progress').style.width = pct + '%';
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
            alert("¡Tiempo finalizado! Se procederá a corregir el examen automáticamente.");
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

        // Marcar siempre la correcta en verde
        document.getElementById(`opt-${idx}-${q.correcta}`).classList.add('option-correct');

        if (!selected) {
            blank++;
        } else {
            const val = parseInt(selected.value);
            if (val === q.correcta) {
                correct++;
                // Si estaba en fallos y la acierta, la quitamos de fallos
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

    // Fórmula oposición: cada 3 fallos resta 1 acierto
    const netHits = Math.max(0, correct - (wrong / 3));
    const score10 = ((netHits / currentQuestions.length) * 10).toFixed(2);

    userStats.testsDone++;
    userStats.scores.push(parseFloat(score10));
    localStorage.setItem('ujier_stats', JSON.stringify(userStats));

    document.getElementById('final-score').textContent = score10;
    document.getElementById('res-correct').textContent = correct;
    document.getElementById('res-wrong').textContent = wrong;
    document.getElementById('res-blank').textContent = blank;

    const feedback = document.getElementById('res-feedback');
    if (parseFloat(score10) >= 8) {
        feedback.textContent = "¡Excelente nivel! Estás en puntuación de plaza.";
    } else if (parseFloat(score10) >= 5) {
        feedback.textContent = "Aprobado. Sigue repasando los fallos para asegurar plaza entre los 50 mejores.";
    } else {
        feedback.textContent = "Necesitas reforzar el temario. Revisa las explicaciones justo debajo.";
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
        container.innerHTML = `<div class="card"><p>¡Enhorabuena! No tienes preguntas falladas pendientes de repaso.</p></div>`;
        return;
    }

    container.innerHTML = userStats.failedIndices.map((qIdx, i) => {
        const q = QUESTIONS_DB[qIdx];
        if (!q) return '';
        return `
            <div class="question-block">
                <span class="card-tag">Tema ${q.tema}</span>
                <div class="question-title">${i + 1}. ${q.pregunta}</div>
                <p style="color: var(--success); font-weight: 600; margin-bottom: 8px;">
                    ✅ Respuesta correcta: ${String.fromCharCode(65 + q.correcta)}) ${q.opciones[q.correcta]}
                </p>
                <div class="explanation-box" style="display: block;">
                    <strong>Explicación:</strong> ${q.explicacion}
                </div>
            </div>
        `;
    }).join('');
}
