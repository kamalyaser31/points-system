let students = JSON.parse(localStorage.getItem("students_list")) || [];
let points = JSON.parse(localStorage.getItem("students_points")) || {};
let activeStudent = localStorage.getItem("active_student") || "";
let history = JSON.parse(localStorage.getItem("students_history")) || [];

function saveData() {
  localStorage.setItem("students_list", JSON.stringify(students));
  localStorage.setItem("students_points", JSON.stringify(points));
  localStorage.setItem("active_student", activeStudent);
  localStorage.setItem("students_history", JSON.stringify(history));
}

function addLog(name, action, val) {
  const localeMap = { "ar": "ar-EG", "en": "en-US", "de": "de-DE" };
  const currentLocale = localeMap[currentLang] || "ar-EG";
  
  const entry = {
    name: name,
    action: action,
    val: val,
    time: new Date().toLocaleTimeString(currentLocale, { hour: '2-digit', minute: '2-digit' })
  };
  history.unshift(entry);
  if (history.length > 15) history.pop(); 
  saveData();
}

function addStudent() {
  const input = document.getElementById('new-student-name');
  const name = input.value.trim();
  if (name && !students.includes(name)) {
    students.push(name);
    points[name] = 0;
    activeStudent = name;
    input.value = '';
    init();
    saveData();
  } else if (students.includes(name)) {
    alert(i18n.alerts.exists);
  }
}

function removeStudent() {
  if (!activeStudent) return;
  const confirmMsg = i18n.alerts.confirm_del.replace('{{name}}', activeStudent);
  if (confirm(confirmMsg)) {
    students = students.filter(s => s !== activeStudent);
    delete points[activeStudent];
    activeStudent = students.length > 0 ? students[0] : "";
    init();
    saveData();
  }
}

function switchStudent() {
  activeStudent = document.getElementById('student-selector').value;
  updateUI();
  saveData();
}

function updatePointsData(val) {
  if (!activeStudent) return;
  points[activeStudent] = (points[activeStudent] || 0) + val;
  if (points[activeStudent] < 0) points[activeStudent] = 0;
  
  addLog(activeStudent, val > 0 ? 'add' : 'sub', Math.abs(val));
  saveData();
}

function resetPoints() {
  const confirmMsg = i18n.alerts.confirm_reset.replace('{{name}}', activeStudent);
  if (confirm(confirmMsg)) {
    points[activeStudent] = 0;
    addLog(activeStudent, 'reset', 0);
    updateUI();
    saveData();
  }
}
