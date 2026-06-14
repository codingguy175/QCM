import { quizData } from './data/questions.js';

// ==========================================================================
// APPLICATION STATE
// ==========================================================================

const state = {
  user: {
    name: "Futur Docteur",
    univ: "Université d'Algérie"
  },
  scores: {}, // Format: { courseId: percentage }
  history: [], // List of completed runs
  theme: "light",
  
  // Current active quiz state
  activeQuiz: {
    courseId: null,
    questions: [],
    currentIndex: 0,
    answers: {}, // Format: { questionIndex: [selectedIndices] }
    validated: {}, // Format: { questionIndex: boolean }
    startTime: null,
    timeSpent: 0,
    timerInterval: null,
    isExamMode: false
  }
};

// ==========================================================================
// DOM ELEMENTS
// ==========================================================================

const DOM = {
  // Views
  dashboardView: document.getElementById('dashboardView'),
  quizView: document.getElementById('quizView'),
  resultView: document.getElementById('resultView'),
  
  // Header / Profile
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  profileBadgeBtn: document.getElementById('profileBadgeBtn'),
  headerUserName: document.getElementById('headerUserName'),
  headerUserUniv: document.getElementById('headerUserUniv'),
  welcomeName: document.getElementById('welcomeName'),
  userAvatar: document.getElementById('userAvatar'),
  
  // Stats
  statCompleted: document.getElementById('statCompleted'),
  statAvgScore: document.getElementById('statAvgScore'),
  statRank: document.getElementById('statRank'),
  
  // Modal
  profileModal: document.getElementById('profileModal'),
  closeProfileModal: document.getElementById('closeProfileModal'),
  profileForm: document.getElementById('profileForm'),
  userNameInput: document.getElementById('userNameInput'),
  userUnivSelect: document.getElementById('userUnivSelect'),
  
  // Settings
  examModeToggle: document.getElementById('examModeToggle'),
  coursesGrid: document.getElementById('coursesGrid'),
  
  // Quiz
  exitQuizBtn: document.getElementById('exitQuizBtn'),
  quizTopicTitle: document.getElementById('quizTopicTitle'),
  quizQuestionsCount: document.getElementById('quizQuestionsCount'),
  timerClock: document.getElementById('timerClock'),
  timerBarFill: document.getElementById('timerBarFill'),
  modeIndicator: document.getElementById('modeIndicator'),
  navDots: document.getElementById('navDots'),
  estimatedScore: document.getElementById('estimatedScore'),
  questionBadge: document.getElementById('questionBadge'),
  questionTypeBadge: document.getElementById('questionTypeBadge'),
  questionText: document.getElementById('questionText'),
  optionsList: document.getElementById('optionsList'),
  explanationBox: document.getElementById('explanationBox'),
  explanationText: document.getElementById('explanationText'),
  
  // Navigation actions
  prevQuestionBtn: document.getElementById('prevQuestionBtn'),
  validateAnswerBtn: document.getElementById('validateAnswerBtn'),
  nextQuestionBtn: document.getElementById('nextQuestionBtn'),
  finishQuizBtn: document.getElementById('finishQuizBtn'),
  
  // Results
  resultTitle: document.getElementById('resultTitle'),
  resultSubtitle: document.getElementById('resultSubtitle'),
  resultScoreText: document.getElementById('resultScoreText'),
  resultPercentage: document.getElementById('resultPercentage'),
  scoreProgress: document.getElementById('scoreProgress'),
  resultTime: document.getElementById('resultTime'),
  resultBadge: document.getElementById('resultBadge'),
  resultMode: document.getElementById('resultMode'),
  btnRestartQuiz: document.getElementById('btnRestartQuiz'),
  btnBackToDashboard: document.getElementById('btnBackToDashboard'),
  reviewQuestionsList: document.getElementById('reviewQuestionsList')
};

// ==========================================================================
// INITIALIZATION & LOCALSTORAGE
// ==========================================================================

function initApp() {
  loadStateFromLocalStorage();
  setupEventListeners();
  renderDashboardStats();
  renderCourses();
  applyTheme();
}

function loadStateFromLocalStorage() {
  const savedUser = localStorage.getItem('infectio_qcm_user');
  if (savedUser) {
    state.user = JSON.parse(savedUser);
  } else {
    // Open profile modal on first visit
    setTimeout(() => {
      openProfileModal();
    }, 1000);
  }
  
  const savedScores = localStorage.getItem('infectio_qcm_scores');
  if (savedScores) {
    state.scores = JSON.parse(savedScores);
  }
  
  const savedTheme = localStorage.getItem('infectio_qcm_theme');
  if (savedTheme) {
    state.theme = savedTheme;
  } else {
    // Check system preference
    state.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  
  updateHeaderProfileDOM();
}

function saveUserToLocalStorage() {
  localStorage.setItem('infectio_qcm_user', JSON.stringify(state.user));
  updateHeaderProfileDOM();
}

function saveScoreToLocalStorage(courseId, scorePercentage) {
  state.scores[courseId] = Math.max(state.scores[courseId] || 0, scorePercentage);
  localStorage.setItem('infectio_qcm_scores', JSON.stringify(state.scores));
  renderDashboardStats();
  renderCourses();
}

function updateHeaderProfileDOM() {
  DOM.headerUserName.textContent = state.user.name;
  DOM.headerUserUniv.textContent = state.user.univ;
  DOM.welcomeName.textContent = state.user.name;
  
  // Generate a simple 2 letter avatar
  const initials = state.user.name.split(' ')
    .map(word => word.charAt(0))
    .join('')
    .substring(0, 2)
    .toUpperCase();
  DOM.userAvatar.textContent = initials || "Dr";
}

// ==========================================================================
// NAVIGATION (SPA VIEWS)
// ==========================================================================

function switchView(viewId) {
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });
  
  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ==========================================================================
// THEME MANAGEMENT
// ==========================================================================

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('infectio_qcm_theme', state.theme);
  applyTheme();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
}

// ==========================================================================
// USER PROFILE MODAL
// ==========================================================================

function openProfileModal() {
  DOM.userNameInput.value = state.user.name;
  DOM.userUnivSelect.value = state.user.univ;
  DOM.profileModal.style.display = 'flex';
}

function closeProfileModal() {
  DOM.profileModal.style.display = 'none';
}

// ==========================================================================
// DASHBOARD RENDERING
// ==========================================================================

function renderDashboardStats() {
  const completedCount = Object.keys(state.scores).length;
  DOM.statCompleted.textContent = `${completedCount}/6`;
  
  let totalScore = 0;
  let count = 0;
  for (const courseId in state.scores) {
    totalScore += state.scores[courseId];
    count++;
  }
  
  const avg = count > 0 ? Math.round(totalScore / count) : 0;
  DOM.statAvgScore.textContent = count > 0 ? `${avg}%` : '--%';
  
  // Custom Algerian medical title depending on avg score
  let rank = "Candidat";
  if (count === 0) rank = "Externe";
  else if (avg < 50) rank = "Externe Assidu";
  else if (avg < 75) rank = "Interne Major";
  else if (avg < 90) rank = "Futur Résident";
  else rank = "Résident Majeur 🇩🇿";
  
  DOM.statRank.textContent = rank;
}

function renderCourses() {
  DOM.coursesGrid.innerHTML = '';
  
  quizData.forEach(course => {
    const score = state.scores[course.id];
    const isCompleted = score !== undefined;
    
    // Create card element
    const card = document.createElement('div');
    card.className = `course-card glass-panel ${isCompleted ? 'validated' : ''}`;
    
    // Custom icons depending on course topic
    let svgIcon = '';
    if (course.id === 'ias') {
      svgIcon = `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="9" x2="15" y2="9"></line><line x1="9" y1="13" x2="15" y2="13"></line><line x1="9" y1="17" x2="15" y2="17"></line></svg>`;
    } else if (course.id === 'hsv_vzv') {
      svgIcon = `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>`;
    } else if (course.id === 'rage') {
      svgIcon = `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>`;
    } else if (course.id === 'meningites') {
      svgIcon = `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`;
    } else if (course.id === 'tetanos') {
      svgIcon = `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`;
    } else { // rubéole
      svgIcon = `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle></svg>`;
    }
    
    card.innerHTML = `
      <div class="course-icon-wrapper">
        ${svgIcon}
      </div>
      <h4>${course.title}</h4>
      <p>${course.description}</p>
      <div class="course-footer">
        <span class="course-meta">${course.questions.length} questions</span>
        ${isCompleted ? `<span class="course-score-badge ${score === 100 ? 'perfect' : ''}">Score: ${score}%</span>` : `<span class="course-meta" style="font-weight:700; color:var(--color-primary);">Commencer →</span>`}
      </div>
    `;
    
    card.addEventListener('click', () => {
      initQuiz(course.id);
    });
    
    DOM.coursesGrid.appendChild(card);
  });
}

// ==========================================================================
// QUIZ RUN ENGINE
// ==========================================================================

function initQuiz(courseId) {
  const course = quizData.find(c => c.id === courseId);
  if (!course) return;
  
  // Setup active quiz state
  state.activeQuiz = {
    courseId: courseId,
    questions: course.questions,
    currentIndex: 0,
    answers: {},
    validated: {},
    startTime: Date.now(),
    timeSpent: 0,
    timerInterval: null,
    isExamMode: DOM.examModeToggle.checked
  };
  
  // Update static layout details
  DOM.quizTopicTitle.textContent = course.title;
  DOM.quizQuestionsCount.textContent = `${course.questions.length} questions de cours`;
  DOM.modeIndicator.textContent = state.activeQuiz.isExamMode ? "Mode Examen Blanc" : "Mode Entraînement";
  
  // Timer setup
  setupTimer();
  
  // Render Navigation Dots
  renderNavDots();
  
  // Load first question
  renderQuestion();
  
  // Switch to quiz screen
  switchView('quizView');
}

function setupTimer() {
  if (state.activeQuiz.timerInterval) {
    clearInterval(state.activeQuiz.timerInterval);
  }
  
  DOM.timerClock.textContent = "00:00";
  DOM.timerBarFill.style.width = "100%";
  
  // For Exam Mode, we allocate 1.5 minutes per question (e.g. 5 questions = 7.5 mins)
  const totalSeconds = state.activeQuiz.questions.length * 90;
  let remainingSeconds = totalSeconds;
  
  if (state.activeQuiz.isExamMode) {
    state.activeQuiz.timerInterval = setInterval(() => {
      remainingSeconds--;
      state.activeQuiz.timeSpent++;
      
      // Calculate minutes and seconds
      const minutes = Math.floor(remainingSeconds / 60);
      const seconds = remainingSeconds % 60;
      DOM.timerClock.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      
      // Update visual fill bar
      const fillPercentage = (remainingSeconds / totalSeconds) * 100;
      DOM.timerBarFill.style.width = `${fillPercentage}%`;
      
      if (remainingSeconds <= 0) {
        clearInterval(state.activeQuiz.timerInterval);
        alert("Le temps imparti est écoulé ! Soumission de l'épreuve.");
        finishQuiz();
      }
    }, 1000);
  } else {
    // Practice mode counts upwards
    state.activeQuiz.timerInterval = setInterval(() => {
      state.activeQuiz.timeSpent++;
      const minutes = Math.floor(state.activeQuiz.timeSpent / 60);
      const seconds = state.activeQuiz.timeSpent % 60;
      DOM.timerClock.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      DOM.timerBarFill.style.width = "100%";
    }, 1000);
  }
}

function renderNavDots() {
  DOM.navDots.innerHTML = '';
  state.activeQuiz.questions.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.textContent = idx + 1;
    dot.addEventListener('click', () => {
      // In exam mode, we can click freely. In practice mode, we allow navigating back and forth.
      state.activeQuiz.currentIndex = idx;
      renderQuestion();
    });
    DOM.navDots.appendChild(dot);
  });
}

function updateNavDotsClasses() {
  const dots = DOM.navDots.querySelectorAll('.dot');
  dots.forEach((dot, idx) => {
    dot.className = 'dot';
    if (idx === state.activeQuiz.currentIndex) {
      dot.classList.add('active');
    }
    
    const isAnswered = state.activeQuiz.answers[idx] !== undefined && state.activeQuiz.answers[idx].length > 0;
    
    if (state.activeQuiz.isExamMode) {
      if (isAnswered) {
        dot.classList.add('answered');
      }
    } else {
      // In Practice mode, check if answer was validated and if correct
      const isValidated = state.activeQuiz.validated[idx];
      if (isValidated) {
        const question = state.activeQuiz.questions[idx];
        const answers = state.activeQuiz.answers[idx] || [];
        
        const isCorrect = checkAnswerCorrectness(question, answers);
        if (isCorrect) {
          dot.classList.add('correct');
        } else {
          dot.classList.add('wrong');
        }
      } else if (isAnswered) {
        dot.classList.add('answered');
      }
    }
  });
}

function checkAnswerCorrectness(question, selectedIndices) {
  if (selectedIndices.length !== question.correct.length) return false;
  return selectedIndices.every(idx => question.correct.includes(idx));
}

function renderQuestion() {
  const currentIdx = state.activeQuiz.currentIndex;
  const question = state.activeQuiz.questions[currentIdx];
  
  // Highlight navigation dots
  updateNavDotsClasses();
  
  // Update Question Header elements
  DOM.questionBadge.textContent = `Question ${currentIdx + 1}/${state.activeQuiz.questions.length}`;
  DOM.questionTypeBadge.textContent = question.type === 'single' ? 'Question à Choix Unique (QCS)' : 'Question à Choix Multiple (QCM)';
  DOM.questionText.textContent = question.text;
  
  // Clear options
  DOM.optionsList.innerHTML = '';
  
  // Setup card container data attribute for multi-select
  const container = document.querySelector('.question-container');
  container.setAttribute('data-type', question.type);
  
  const selectedIndices = state.activeQuiz.answers[currentIdx] || [];
  const isValidated = state.activeQuiz.validated[currentIdx];
  
  question.options.forEach((optionText, idx) => {
    const optionCard = document.createElement('div');
    optionCard.className = `option-card ${selectedIndices.includes(idx) ? 'selected' : ''}`;
    
    // In practice mode, render correct/incorrect overlays if validated
    if (!state.activeQuiz.isExamMode && isValidated) {
      const isCorrectIndex = question.correct.includes(idx);
      const isSelectedIndex = selectedIndices.includes(idx);
      
      if (isCorrectIndex) {
        optionCard.classList.add('correct');
      } else if (isSelectedIndex && !isCorrectIndex) {
        optionCard.classList.add('wrong');
      }
    }
    
    optionCard.innerHTML = `
      <div class="option-check">
        <span class="option-check-dot"></span>
      </div>
      <span class="option-text">${optionText}</span>
    `;
    
    // Click listener
    if (state.activeQuiz.isExamMode || !isValidated) {
      optionCard.addEventListener('click', () => {
        selectOption(idx);
      });
    }
    
    DOM.optionsList.appendChild(optionCard);
  });
  
  // Handle Explanation Panel
  if (!state.activeQuiz.isExamMode && isValidated) {
    DOM.explanationText.innerHTML = question.explanation;
    DOM.explanationBox.style.display = 'block';
  } else {
    DOM.explanationBox.style.display = 'none';
  }
  
  // Action Buttons state
  DOM.prevQuestionBtn.disabled = currentIdx === 0;
  
  if (state.activeQuiz.isExamMode) {
    // Exam mode doesn't validate individual questions
    DOM.validateAnswerBtn.style.display = 'none';
    DOM.nextQuestionBtn.style.display = currentIdx < state.activeQuiz.questions.length - 1 ? 'inline-flex' : 'none';
    DOM.finishQuizBtn.style.display = currentIdx === state.activeQuiz.questions.length - 1 ? 'inline-flex' : 'none';
  } else {
    // Practice mode
    DOM.validateAnswerBtn.style.display = !isValidated ? 'inline-flex' : 'none';
    DOM.validateAnswerBtn.disabled = selectedIndices.length === 0;
    
    DOM.nextQuestionBtn.style.display = isValidated && currentIdx < state.activeQuiz.questions.length - 1 ? 'inline-flex' : 'none';
    DOM.finishQuizBtn.style.display = isValidated && currentIdx === state.activeQuiz.questions.length - 1 ? 'inline-flex' : 'none';
  }
  
  // Estimated score calculation helper
  updateEstimatedScore();
}

function selectOption(index) {
  const currentIdx = state.activeQuiz.currentIndex;
  const question = state.activeQuiz.questions[currentIdx];
  
  let selected = state.activeQuiz.answers[currentIdx] || [];
  
  if (question.type === 'single') {
    // Clear others
    selected = [index];
  } else {
    // Toggle multi selection
    if (selected.includes(index)) {
      selected = selected.filter(i => i !== index);
    } else {
      selected.push(index);
    }
  }
  
  state.activeQuiz.answers[currentIdx] = selected;
  
  // Re-render
  renderQuestion();
}

function validateCurrentAnswer() {
  const currentIdx = state.activeQuiz.currentIndex;
  state.activeQuiz.validated[currentIdx] = true;
  
  // Re-render to show correction and explanation
  renderQuestion();
}

function updateEstimatedScore() {
  if (state.activeQuiz.isExamMode) {
    DOM.estimatedScore.textContent = "-- %";
    return;
  }
  
  let correctCount = 0;
  let validatedCount = 0;
  
  state.activeQuiz.questions.forEach((q, idx) => {
    if (state.activeQuiz.validated[idx]) {
      validatedCount++;
      const ans = state.activeQuiz.answers[idx] || [];
      if (checkAnswerCorrectness(q, ans)) {
        correctCount++;
      }
    }
  });
  
  if (validatedCount > 0) {
    const scorePct = Math.round((correctCount / validatedCount) * 100);
    DOM.estimatedScore.textContent = `${scorePct} %`;
  } else {
    DOM.estimatedScore.textContent = "0 %";
  }
}

function navigateQuestion(direction) {
  const nextIdx = state.activeQuiz.currentIndex + direction;
  if (nextIdx >= 0 && nextIdx < state.activeQuiz.questions.length) {
    state.activeQuiz.currentIndex = nextIdx;
    renderQuestion();
  }
}

// ==========================================================================
// RESULTS & SUBMISSION
// ==========================================================================

function finishQuiz() {
  // Clear the timer
  if (state.activeQuiz.timerInterval) {
    clearInterval(state.activeQuiz.timerInterval);
  }
  
  const totalQuestions = state.activeQuiz.questions.length;
  let correctAnswersCount = 0;
  
  state.activeQuiz.questions.forEach((question, idx) => {
    const answers = state.activeQuiz.answers[idx] || [];
    if (checkAnswerCorrectness(question, answers)) {
      correctAnswersCount++;
    }
  });
  
  const scorePct = Math.round((correctAnswersCount / totalQuestions) * 100);
  
  // Save score locally
  saveScoreToLocalStorage(state.activeQuiz.courseId, scorePct);
  
  // Draw result screen elements
  renderResultsScreen(correctAnswersCount, totalQuestions, scorePct);
  
  // Transition View
  switchView('resultView');
}

function renderResultsScreen(correctCount, totalCount, scorePct) {
  // Set text scores
  DOM.resultScoreText.textContent = `${correctCount}/${totalCount}`;
  DOM.resultPercentage.textContent = `${scorePct}%`;
  
  // Circular progress conic-gradient (e.g. correct color vs fallback background)
  DOM.scoreProgress.style.background = `conic-gradient(var(--color-primary) ${scorePct * 3.6}deg, var(--bg-secondary) 0deg)`;
  
  // Time representation
  const minutes = Math.floor(state.activeQuiz.timeSpent / 60);
  const seconds = state.activeQuiz.timeSpent % 60;
  DOM.resultTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  
  // Mode label
  DOM.resultMode.textContent = state.activeQuiz.isExamMode ? "Examen Blanc" : "Entraînement";
  
  // Rank and messages
  let title = "Épreuve validée !";
  let subtitle = "Continuez vos révisions pour le Concours.";
  let badgeName = "Insuffisant";
  
  if (scorePct === 100) {
    title = "Score Parfait ! 🌟";
    subtitle = "Félicitations, vous maîtrisez parfaitement ce chapitre de Maladies Infectieuses.";
    badgeName = "Majeur de Promo 🇩🇿";
  } else if (scorePct >= 80) {
    title = "Excellent travail !";
    subtitle = "Vos connaissances cliniques sont très solides.";
    badgeName = "Reçu avec Mention";
  } else if (scorePct >= 50) {
    title = "Module validé";
    subtitle = "La moyenne est atteinte, mais quelques révisions supplémentaires s'imposent.";
    badgeName = "Admis";
  } else {
    title = "Travail insuffisant";
    subtitle = "Prenez le temps de relire les explications pour progresser.";
    badgeName = "Ajourné";
  }
  
  DOM.resultTitle.textContent = title;
  DOM.resultSubtitle.textContent = subtitle;
  DOM.resultBadge.textContent = badgeName;
  
  // Render full corrections list
  DOM.reviewQuestionsList.innerHTML = '';
  
  state.activeQuiz.questions.forEach((question, idx) => {
    const selected = state.activeQuiz.answers[idx] || [];
    const isCorrect = checkAnswerCorrectness(question, selected);
    
    const reviewItem = document.createElement('div');
    reviewItem.className = 'review-item';
    
    // Render options inside review
    let optionsHtml = '';
    question.options.forEach((optText, optIdx) => {
      const isSelected = selected.includes(optIdx);
      const isRight = question.correct.includes(optIdx);
      
      let optClass = '';
      if (isRight) optClass = 'correct';
      else if (isSelected && !isRight) optClass = 'wrong';
      
      optionsHtml += `
        <div class="review-option ${optClass}">
          ${isSelected ? '<strong>[Sélectionné]</strong> ' : ''}${optText}
        </div>
      `;
    });
    
    reviewItem.innerHTML = `
      <div class="review-item-header">
        <h4 class="review-item-title">Q${idx + 1}. ${question.text}</h4>
        <span class="review-status-badge ${isCorrect ? 'correct' : 'wrong'}">${isCorrect ? 'Correct' : 'Erreur'}</span>
      </div>
      <div class="review-options">
        ${optionsHtml}
      </div>
      <div class="review-explanation">
        <strong>Explication :</strong> ${question.explanation}
      </div>
    `;
    
    DOM.reviewQuestionsList.appendChild(reviewItem);
  });
}

// ==========================================================================
// EVENT LISTENERS Setup
// ==========================================================================

function setupEventListeners() {
  // Theme Toggle
  DOM.themeToggleBtn.addEventListener('click', toggleTheme);
  
  // Profile Modal
  DOM.profileBadgeBtn.addEventListener('click', openProfileModal);
  DOM.closeProfileModal.addEventListener('click', closeProfileModal);
  
  DOM.profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.name = DOM.userNameInput.value.trim() || "Futur Docteur";
    state.user.univ = DOM.userUnivSelect.value;
    saveUserToLocalStorage();
    closeProfileModal();
  });
  
  // Close modal when clicking backdrop
  DOM.profileModal.addEventListener('click', (e) => {
    if (e.target === DOM.profileModal) {
      closeProfileModal();
    }
  });
  
  // Exit Quiz
  DOM.exitQuizBtn.addEventListener('click', () => {
    if (confirm("Êtes-vous sûr de vouloir abandonner l'épreuve en cours ? Vos réponses ne seront pas enregistrées.")) {
      if (state.activeQuiz.timerInterval) {
        clearInterval(state.activeQuiz.timerInterval);
      }
      switchView('dashboardView');
    }
  });
  
  // Question actions navigation
  DOM.prevQuestionBtn.addEventListener('click', () => navigateQuestion(-1));
  DOM.nextQuestionBtn.addEventListener('click', () => navigateQuestion(1));
  
  DOM.validateAnswerBtn.addEventListener('click', validateCurrentAnswer);
  DOM.finishQuizBtn.addEventListener('click', finishQuiz);
  
  // Result actions
  DOM.btnRestartQuiz.addEventListener('click', () => {
    initQuiz(state.activeQuiz.courseId);
  });
  
  DOM.btnBackToDashboard.addEventListener('click', () => {
    switchView('dashboardView');
  });
}

// Start application
document.addEventListener('DOMContentLoaded', initApp);
// Direct call in case DOMContentLoaded has already fired
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initApp();
}
