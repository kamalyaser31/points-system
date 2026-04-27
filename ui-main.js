function applyLang() {
  i18n = translations[currentLang];
  
  // العناوين والنصوص الأساسية
  document.getElementById('page-title').textContent = i18n.title;
  document.getElementById('new-student-name').placeholder = i18n.admin.placeholder;
  document.getElementById('btn-add-txt').textContent = i18n.admin.add;
  document.getElementById('btn-del-txt').textContent = i18n.admin.remove;
  document.getElementById('txt-well-done').textContent = i18n.controls.add;
  document.getElementById('txt-try-again').textContent = i18n.controls.sub;
  document.getElementById('txt-reset').textContent = i18n.controls.reset;
  document.getElementById('txt-empty').textContent = i18n.empty;
  document.getElementById('btn-close-surprise').textContent = i18n.surprise.thanks;
  document.getElementById('log-title').textContent = i18n.log.title;
  document.getElementById('msg').textContent = i18n.card.encouragement;
  
  // تحديث عنوان المفاجأة إذا كانت مفتوحة
  const surpriseOverlay = document.getElementById('surprise-overlay');
  if (surpriseOverlay && surpriseOverlay.style.display === 'flex') {
    document.getElementById('surprise-title').textContent = `${i18n.surprise.title} (${activeStudent})`;
  }
  
  // تحديث المؤقت إذا لم يكن يعمل
  const timerBtn = document.getElementById('timer-control');
  if (timerBtn && !isTimerRunning) {
    timerBtn.textContent = i18n.timer.start;
  }
  
  // تحديث خيارات السمات
  const themeSelector = document.getElementById('theme-selector');
  if (themeSelector) {
    const themeVal = themeSelector.value;
    themeSelector.innerHTML = `
      <option value="standard">${i18n.themes.standard}</option>
      <option value="garden">${i18n.themes.garden}</option>
      <option value="space">${i18n.themes.space}</option>
    `;
    themeSelector.value = themeVal;
  }

  document.documentElement.dir = (currentLang === 'ar') ? 'rtl' : 'ltr';
  document.documentElement.lang = currentLang;
  
  // تحديث السجل لضمان ظهور الوقت بالصيغة المحلية الصحيحة
  updateHistoryUI();
  
  if (typeof updateUI === "function") updateUI();
}

function changeLang() {
  currentLang = document.getElementById('lang-selector').value;
  localStorage.setItem("app_lang", currentLang);
  applyLang();
}

function init() {
  document.getElementById('lang-selector').value = currentLang;
  applyLang();
  applyTheme();

  const selector = document.getElementById('student-selector');
  selector.innerHTML = '';
  students.forEach(name => {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = name;
    if (name === activeStudent) opt.selected = true;
    selector.appendChild(opt);
  });

  if (students.length > 0) {
    if (!activeStudent || !students.includes(activeStudent)) activeStudent = students[0];
    document.getElementById('main-card').style.display = 'block';
    document.getElementById('empty-msg').style.display = 'none';
    updateUI();
  } else {
    document.getElementById('main-card').style.display = 'none';
    document.getElementById('empty-msg').style.display = 'block';
  }
}

function updateUI() {
  if (!activeStudent || !i18n.ranks) return;
  
  const score = points[activeStudent] || 0;
  document.getElementById('display-name').textContent = activeStudent;
  document.getElementById('score').textContent = score;
  
  let currentRank = i18n.ranks[0];
  for (let r of i18n.ranks) {
    if (score >= r.min) currentRank = r;
  }
  document.getElementById('rank-title').textContent = currentRank.title;
  document.getElementById('avatar-display').textContent = currentRank.avatar;
  
  const nextGoal = 15;
  const currentProgress = score % nextGoal;
  const progressPercent = (currentProgress / nextGoal) * 100;
  const progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    progressBar.style.width = progressPercent + '%';
    progressBar.textContent = Math.round(progressPercent) + '%';
  }
  
  const remaining = nextGoal - currentProgress;
  const label = document.getElementById('progress-label');
  if (label) label.textContent = i18n.card.remains.replace('{{count}}', remaining);

  const starsBox = document.getElementById('stars-box');
  starsBox.innerHTML = '';
  for (let i = 0; i < score; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    star.textContent = '⭐';
    starsBox.appendChild(star);
  }

  updateHistoryUI();

  if (score > 0 && score % nextGoal === 0) {
    showSurprise();
  } else if (score > 0 && score % 5 === 0) {
    launchCelebration();
  }
}

function updateHistoryUI() {
  const logList = document.getElementById('log-list');
  if (!logList) return;
  
  if (history.length === 0) {
    logList.innerHTML = `<div class="log-empty">${i18n.log.empty}</div>`;
    return;
  }
  
  logList.innerHTML = '';
  history.forEach(entry => {
    const div = document.createElement('div');
    div.className = `log-item log-${entry.action}`;
    let msg = i18n.log[entry.action].replace('{{name}}', entry.name).replace('{{val}}', entry.val);
    div.innerHTML = `<span>${msg}</span> <small>${entry.time}</small>`;
    logList.appendChild(div);
  });
}

// دالة واجهة المستخدم لإضافة النقاط (تغلف منطق البيانات وتضيف مؤثرات بصرية)
function updatePoints(val) {
  if (!activeStudent) return;

  // إذا كان المؤقت يعمل والعملية إضافة، نمنح نجمة البرق
  if (val > 0 && isTimerRunning) {
    showLightning();
    document.getElementById('msg').textContent = i18n.timer.lightning;
    updatePointsData(1); // نقطة إضافية للسرعة
  }
  
  updatePointsData(val); // تنفيذ العملية الأصلية
  
  if (val > 0) {
    playSound(523, 0.1); 
    const randomMsg = i18n.messages[Math.floor(Math.random() * i18n.messages.length)];
    document.getElementById('msg').textContent = randomMsg;
  }
  
  updateUI();
}

document.addEventListener('DOMContentLoaded', init);
