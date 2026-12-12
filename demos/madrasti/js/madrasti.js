'use strict';

(() => {
  const { esc, toast, mountDemoBanner } = window.DemoUtils;
  const { qrDataUrl, qrPayload, initials, downloadStudentCardsPdf, downloadReportCardPdf } = window.MadrastiPdfQr;
  const STORAGE_KEY = 'madrasti_demo';

  // French is the principal language for MADRASTI, with full English support via ?lang=en or toggle
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let lang = urlLang === 'en' ? 'en' : 'fr';
  const t = (fr, en) => (lang === 'en' ? en : fr);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return window.MadrastiSeed.createInitialState();
      const parsed = JSON.parse(raw);
      return { ...window.MadrastiSeed.createInitialState(), ...parsed };
    } catch {
      return window.MadrastiSeed.createInitialState();
    }
  }

  let state = loadState();
  let charts = [];
  let notifOpen = false;
  let cardFilterYear = state.school.currentYear;
  let cardFilterClass = 'c1';
  let selectedCardStudentIds = ['s1'];

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function destroyCharts() {
    charts.forEach(c => { try { c.destroy(); } catch {} });
    charts = [];
  }

  // =========================================================================
  // DOMAIN HELPERS (Weighted Averages /20, Conflict Detection, Scoped Data)
  // =========================================================================
  const getClass = id => state.classes.find(c => c.id === id);
  const getSubject = id => state.subjects.find(s => s.id === id);
  const getTeacher = id => state.teachers.find(tc => tc.id === id);
  const getStudent = id => state.students.find(s => s.id === id);
  const getParent = id => state.parents.find(p => p.id === id);

  function calcStudentSummary(studentId) {
    const sGrades = state.grades.filter(g => g.studentId === studentId);
    let weightedSum = 0;
    let totalCoeff = 0;
    const bySubject = state.subjects.map(sub => {
      const list = sGrades.filter(g => g.subjectId === sub.id);
      if (!list.length) return { subject: sub, count: 0, avg: null, grades: [] };
      const avg = list.reduce((acc, g) => acc + Number(g.score), 0) / list.length;
      weightedSum += avg * sub.coeff;
      totalCoeff += sub.coeff;
      return { subject: sub, count: list.length, avg, grades: list };
    });
    const generalAvg = totalCoeff > 0 ? weightedSum / totalCoeff : null;
    const att = state.attendance.filter(a => a.studentId === studentId);
    const absencesCount = att.filter(a => a.status === 'absent_justified' || a.status === 'absent_unjustified').length;
    return { bySubject, generalAvg, absencesCount, totalGrades: sGrades.length };
  }

  function toMinutes(hhmm) {
    const [h, m] = String(hhmm || '08:00').split(':').map(Number);
    return h * 60 + (m || 0);
  }

  function detectTimetableConflict(entry, ignoreId = null) {
    const s1 = toMinutes(entry.start), e1 = toMinutes(entry.end);
    if (e1 <= s1) return t('L’heure de fin doit être postérieure à l’heure de début.', 'End time must be after start time.');
    for (const slot of state.timetable) {
      if (ignoreId && slot.id === ignoreId) continue;
      if (slot.day !== entry.day) continue;
      const s2 = toMinutes(slot.start), e2 = toMinutes(slot.end);
      if (Math.max(s1, s2) < Math.min(e1, e2)) {
        if (slot.teacherId === entry.teacherId) {
          return t(`Conflit enseignant : ${getTeacher(entry.teacherId)?.name} a déjà un cours (${slot.start}–${slot.end}).`,
            `Teacher conflict: ${getTeacher(entry.teacherId)?.name} already teaches (${slot.start}–${slot.end}).`);
        }
        if (slot.classId === entry.classId) {
          return t(`Conflit classe : ${getClass(entry.classId)?.name} a déjà une séance (${slot.start}–${slot.end}).`,
            `Class conflict: ${getClass(entry.classId)?.name} already has a session (${slot.start}–${slot.end}).`);
        }
        if (slot.room.toLowerCase() === entry.room.toLowerCase()) {
          return t(`Conflit salle : ${entry.room} est déjà occupée (${slot.start}–${slot.end}).`,
            `Classroom conflict: ${entry.room} is already booked (${slot.start}–${slot.end}).`);
        }
      }
    }
    return null;
  }

  function pushNotification({ text, targetClasses = ['ALL'], targetRoles = ['admin', 'teacher', 'student', 'parent'], studentId = null }) {
    state.notifications.unshift({
      id: 'n-' + Date.now() + Math.random().toString(16).slice(2, 5),
      date: new Date().toISOString().slice(0, 10),
      targetClasses,
      targetRoles,
      studentId,
      text
    });
    if (state.notifications.length > 40) state.notifications = state.notifications.slice(0, 40);
  }

  function getScopedNotifications() {
    const role = state.role;
    if (role === 'admin') return state.notifications.filter(n => n.targetRoles.includes('admin'));
    if (role === 'teacher') {
      const tc = getTeacher(state.activeTeacherId);
      return state.notifications.filter(n => n.targetRoles.includes('teacher') && (n.targetClasses.includes('ALL') || n.targetClasses.some(c => tc.classIds.includes(c))));
    }
    if (role === 'student') {
      const st = getStudent(state.activeStudentId);
      return state.notifications.filter(n => n.targetRoles.includes('student') && (!n.studentId || n.studentId === st.id) && (n.targetClasses.includes('ALL') || n.targetClasses.includes(st.classId)));
    }
    if (role === 'parent') {
      const kids = state.students.filter(s => s.parentId === state.activeParentId);
      const kidIds = kids.map(k => k.id);
      const kidClasses = kids.map(k => k.classId);
      return state.notifications.filter(n => n.targetRoles.includes('parent') && (!n.studentId || kidIds.includes(n.studentId)) && (n.targetClasses.includes('ALL') || n.targetClasses.some(c => kidClasses.includes(c))));
    }
    return [];
  }

  function attLabel(status) {
    const map = {
      present: [t('Présent', 'Present'), 'green'],
      late: [t('En retard', 'Late'), 'amber'],
      absent_justified: [t('Absence justifiée', 'Justified Absence'), 'blue'],
      absent_unjustified: [t('Absence non justifiée', 'Unjustified Absence'), 'red']
    };
    return map[status] || [status, 'blue'];
  }

  // =========================================================================
  // BANNER & THEME
  // =========================================================================
  function applyTheme() {
    document.documentElement.classList.toggle('md-dark', state.theme === 'dark');
  }

  function renderBanner() {
    mountDemoBanner({
      container: document.getElementById('demo-banner'),
      lang,
      onLangToggle: next => {
        lang = next;
        document.documentElement.lang = lang;
        renderApp();
      },
      onReset: () => {
        const curRole = state.role;
        state = window.MadrastiSeed.createInitialState();
        state.role = curRole;
        saveState();
        renderApp();
        toast(t('Données scolaires MADRASTI réinitialisées.', 'MADRASTI sample school data restored.'), 'success');
      }
    });
  }

  // =========================================================================
  // LOGIN / ROLE DEMONSTRATION PAGE (Section 17)
  // =========================================================================
  function renderLogin() {
    destroyCharts();
    const roles = [
      {
        id: 'admin',
        icon: '🏛',
        bg: 'rgba(29,78,216,.12)',
        name: t('Administration', 'Administration'),
        account: t('Direction & Scolarité · Accès complet', 'School Management · Full Access'),
        desc: t(
          'Tableau de bord analytique (4 graphiques), gestion des 32 élèves, enseignants, classes, emploi du temps avec détection de conflits, notes, absences et studio de cartes scolaires PDF recto/verso.',
          'Analytics dashboard (4 charts), 32 students & teachers CRUD, classes, conflict-detecting timetable, grades, attendance, and recto/verso 85.6×54mm PDF student cards.'
        ),
        cta: t('Accéder comme administrateur', 'Access as Administrator')
      },
      {
        id: 'teacher',
        icon: '👩‍🏫',
        bg: 'rgba(13,148,136,.14)',
        name: t('Enseignant', 'Teacher'),
        account: 'Prof. Karim Benali · Mathématiques & Informatique',
        desc: t(
          'Accès limité à vos classes assignées (2BAC-SM-A, 2BAC-PC-B, TC-S-A) : saisie des notes (/20), appel des présences, devoirs notés, supports de cours, examens et messagerie parents.',
          'Scoped to assigned classes (2BAC-SM-A, 2BAC-PC-B, TC-S-A): enter /20 grades, take attendance, create graded homework, publish course materials, exams & parent messaging.'
        ),
        cta: t('Accéder comme enseignant', 'Access as Teacher')
      },
      {
        id: 'student',
        icon: '🎓',
        bg: 'rgba(79,70,229,.12)',
        name: t('Élève', 'Student'),
        account: 'Yasmine El Amrani · 2BAC-SM-A (MAD-2026-001)',
        desc: t(
          'Consultez votre carte scolaire numérique (portefeuille + plein écran + QR), vos notes et moyenne générale (/20), bulletin PDF, emploi du temps, devoirs à rendre et supports de cours.',
          'View your digital wallet student card (full-screen + QR), grades & /20 average, PDF report card, weekly timetable, homework submission simulation, and course materials.'
        ),
        cta: t('Accéder comme élève', 'Access as Student')
      },
      {
        id: 'parent',
        icon: '👨‍👧‍👦',
        bg: 'rgba(217,119,6,.14)',
        name: t('Parent', 'Parent'),
        account: t('M. Hassan El Amrani · 2 enfants (Yasmine & Adam)', 'Mr. Hassan El Amrani · 2 Children (Yasmine & Adam)'),
        desc: t(
          'Suivez vos deux enfants séparément : résultats scolaires, moyennes, bulletins PDF, alertes d’absences en temps réel, devoirs, emplois du temps et messagerie directe avec les professeurs.',
          'Switch between both children: academic performance, grades, PDF report cards, real-time absence notifications, homework monitoring, timetables & teacher messaging.'
        ),
        cta: t('Accéder comme parent', 'Access as Parent')
      }
    ];

    document.getElementById('md-root').innerHTML = `
      <div class="md-login-screen">
        <div class="md-login-box">
          <div class="md-login-head">
            <div class="md-brand-mark">
              <div class="md-brand-icon">M</div>
              <div>
                <h1>MADRASTI — ${t('Gestion Scolaire', 'School Management ERP')}</h1>
                <small>${esc(state.school.name)} · ${esc(state.school.city)} · ${esc(state.school.currentYear)}</small>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="md-btn outline sm" id="md-open-verify">🔍 ${t('Vérifier une carte (QR)', 'Verify Student Card (QR)')}</button>
              <button type="button" class="md-btn outline sm" id="md-login-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
            </div>
          </div>

          <div class="md-demo-notice">
            <strong>${t('Accès Démonstration (Sans authentification réelle)', 'Demonstration Role Access (Not Production Auth)')} :</strong>
            ${t(
              'Sélectionnez un rôle ci-dessous sans mot de passe. Tous les 4 espaces partagent les mêmes données en direct : ajoutez une note ou une absence en tant qu’enseignant, puis basculez vers l’élève, le parent ou l’administration pour constater la synchronisation immédiate !',
              'Pick any role below with no credentials required. All 4 portals share one live dataset: add a grade or mark an absence as a Teacher, then switch to Student, Parent, or Admin to see instant synchronization!'
            )}
          </div>

          <div class="md-role-grid">
            ${roles.map(r => `
              <article class="md-role-card">
                <div class="md-role-top">
                  <span class="md-role-ico" style="background:${r.bg}">${r.icon}</span>
                  <div>
                    <h2>${r.name}</h2>
                    <small>${esc(r.account)}</small>
                  </div>
                </div>
                <p>${r.desc}</p>
                <button type="button" class="md-btn primary" data-enter-role="${r.id}">${r.cta} →</button>
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll('[data-enter-role]').forEach(btn => {
      btn.onclick = () => {
        state.role = btn.dataset.enterRole;
        state.tab = 'dashboard';
        saveState();
        renderApp();
      };
    });
    document.getElementById('md-login-theme').onclick = () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState(); applyTheme(); renderLogin();
    };
    document.getElementById('md-open-verify').onclick = () => openCardVerificationModal('MAD-2026-001');
  }

  // =========================================================================
  // SIDEBAR NAVIGATION PER ROLE
  // =========================================================================
  function getMenuForRole(role) {
    if (role === 'admin') {
      return [
        ['dashboard', '📊', t('Tableau de bord', 'Dashboard')],
        ['students', '🎓', t('Élèves (32)', 'Students (32)')],
        ['teachers', '👩‍🏫', t('Enseignants', 'Teachers')],
        ['classes', '🏫', t('Classes & Matières', 'Classes & Subjects')],
        ['timetable', '🗓', t('Emploi du temps', 'Timetable')],
        ['grades', '📝', t('Notes & Bulletins', 'Grades & Reports')],
        ['attendance', '✅', t('Présences & Absences', 'Attendance')],
        ['cards', '🆔', t('Gestion des cartes scolaires', 'Student Cards')],
        ['communication', '📢', t('Communication & Examens', 'Communication & Exams')]
      ];
    }
    if (role === 'teacher') {
      return [
        ['dashboard', '📊', t('Tableau de bord', 'Dashboard')],
        ['my-classes', '🏫', t('Mes classes & élèves', 'My Classes & Students')],
        ['timetable', '🗓', t('Mon emploi du temps', 'My Timetable')],
        ['attendance', '✅', t('Saisie des présences', 'Attendance Entry')],
        ['grades', '📝', t('Saisie des notes', 'Grade Entry')],
        ['homework', '📚', t('Devoirs & Corrections', 'Homework')],
        ['materials', '📂', t('Supports de cours', 'Course Materials')],
        ['communication', '📢', t('Examens & Annonces', 'Exams & Notices')],
        ['messages', '💬', t('Messagerie Parents', 'Parent Messages')]
      ];
    }
    if (role === 'student') {
      return [
        ['dashboard', '📊', t('Tableau de bord', 'Dashboard')],
        ['my-card', '🆔', t('Ma carte scolaire', 'My Digital Card')],
        ['timetable', '🗓', t('Mon emploi du temps', 'Weekly Timetable')],
        ['grades', '📝', t('Mes notes & Bulletin', 'Grades & Report')],
        ['attendance', '✅', t('Mes présences', 'Attendance History')],
        ['homework', '📚', t('Mes devoirs', 'Homework')],
        ['materials', '📂', t('Supports de cours', 'Course Materials')],
        ['exams', '📅', t('Examens & Annonces', 'Exams & Notices')],
        ['profile', '👤', t('Profil & Documents', 'Profile & Docs')]
      ];
    }
    return [
      ['dashboard', '📊', t('Suivi de l’enfant', 'Child Overview')],
      ['grades', '📝', t('Notes & Bulletin PDF', 'Grades & Report PDF')],
      ['attendance', '✅', t('Présences & Absences', 'Attendance & Alerts')],
      ['homework', '📚', t('Devoirs & Emploi du temps', 'Homework & Timetable')],
      ['exams', '📅', t('Examens & Annonces', 'Exams & Notices')],
      ['messages', '💬', t('Contacter un enseignant', 'Teacher Messaging')]
    ];
  }

  function currentUserBanner() {
    if (state.role === 'admin') return [t('Administration Scolaire', 'School Administration'), t('Directeur / Scolarité', 'Admin Demo Account')];
    if (state.role === 'teacher') {
      const tc = getTeacher(state.activeTeacherId);
      return [tc.name, tc.specialty];
    }
    if (state.role === 'student') {
      const st = getStudent(state.activeStudentId);
      return [st.name, `${getClass(st.classId)?.name || ''} · ${st.regNo}`];
    }
    const pr = getParent(state.activeParentId);
    return [pr.name, t('Espace Parent (2 enfants)', 'Parent Portal (2 children)')];
  }

  // =========================================================================
  // MAIN SHELL RENDERER
  // =========================================================================
  function renderShell() {
    destroyCharts();
    const menu = getMenuForRole(state.role);
    if (!menu.some(m => m[0] === state.tab)) state.tab = 'dashboard';
    const [userName, userSub] = currentUserBanner();
    const notifs = getScopedNotifications();
    const activeItem = menu.find(m => m[0] === state.tab);

    document.getElementById('md-root').innerHTML = `
      <div class="md-shell">
        <aside class="md-sidebar" id="md-sidebar">
          <div class="md-side-head">
            <div class="md-side-brand"><span>M</span> MADRASTI</div>
            <button type="button" class="md-btn sm no-print" id="md-close-side" style="background:rgba(255,255,255,.1);color:#fff;display:none">×</button>
          </div>
          <div class="md-role-pill">
            <strong>${esc(userName)}</strong>
            <small>${esc(userSub)}</small>
          </div>
          <nav class="md-nav">
            ${menu.map(([key, ico, lbl]) => `
              <button type="button" class="${state.tab === key ? 'active' : ''}" data-mtab="${key}">
                <span aria-hidden="true">${ico}</span><span>${lbl}</span>
              </button>
            `).join('')}
          </nav>
          <div class="md-side-foot">
            <button type="button" class="md-btn outline sm" id="md-logout-btn" style="background:rgba(255,255,255,.08);color:#fff;border-color:rgba(255,255,255,.18)">
              ⇄ ${t('Changer de rôle / Déconnexion', 'Switch Role / Logout')}
            </button>
          </div>
        </aside>

        <div class="md-main-col">
          <header class="md-topbar">
            <div class="md-top-left">
              <button type="button" class="md-mobile-menu" id="md-mobile-menu" aria-label="Menu">☰</button>
              <div>
                <strong style="font-family:var(--font-display);font-size:17px">${activeItem ? activeItem[2] : 'MADRASTI'}</strong>
                <div style="font-size:11.5px;color:var(--sub)">${esc(state.school.name)} · ${esc(state.school.currentYear)}</div>
              </div>
            </div>

            <div class="md-top-right">
              <select id="md-quick-role" class="md-role-switch" aria-label="${t('Basculer de rôle démo', 'Quick switch demo role')}">
                <option value="admin" ${state.role === 'admin' ? 'selected' : ''}>🏛 ${t('Admin', 'Admin')}</option>
                <option value="teacher" ${state.role === 'teacher' ? 'selected' : ''}>👩‍🏫 ${t('Enseignant (K. Benali)', 'Teacher (K. Benali)')}</option>
                <option value="student" ${state.role === 'student' ? 'selected' : ''}>🎓 ${t('Élève (Y. El Amrani)', 'Student (Y. El Amrani)')}</option>
                <option value="parent" ${state.role === 'parent' ? 'selected' : ''}>👨‍👧‍👦 ${t('Parent (H. El Amrani)', 'Parent (H. El Amrani)')}</option>
              </select>

              <div style="position:relative">
                <button type="button" class="md-icon-btn" id="md-notif-btn" aria-label="Notifications">
                  🔔 <span class="md-badge-dot">${notifs.length}</span>
                </button>
                <div class="md-notif-pop" id="md-notif-pop" ${notifOpen ? '' : 'hidden'}>
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <strong>${t('Centre de notifications', 'Notification Center')} (${notifs.length})</strong>
                    <button type="button" class="md-btn sm outline" id="md-notif-close">×</button>
                  </div>
                  ${notifs.slice(0, 8).map(n => `
                    <div class="md-notif-item">
                      <strong>${esc(n.date)}</strong>
                      <span>${esc(n.text)}</span>
                    </div>
                  `).join('') || `<p style="color:var(--sub);font-size:13px;margin-top:8px">${t('Aucune notification.', 'No notifications.')}</p>`}
                </div>
              </div>

              <button type="button" class="md-icon-btn" id="md-theme-btn" aria-label="Theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
            </div>
          </header>

          <main class="md-content" id="md-content"></main>
        </div>
      </div>
    `;

    // Wire shell controls
    document.querySelectorAll('[data-mtab]').forEach(b => {
      b.onclick = () => {
        state.tab = b.dataset.mtab;
        saveState();
        renderShell();
      };
    });
    document.getElementById('md-logout-btn').onclick = () => { state.role = null; saveState(); renderApp(); };
    document.getElementById('md-quick-role').onchange = e => {
      state.role = e.target.value;
      state.tab = 'dashboard';
      saveState();
      renderShell();
      toast(t(`Connecté en mode démonstration : ${state.role.toUpperCase()}`, `Switched demo portal to: ${state.role.toUpperCase()}`), 'info');
    };
    document.getElementById('md-theme-btn').onclick = () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState(); applyTheme(); renderShell();
    };
    const notifBtn = document.getElementById('md-notif-btn');
    const notifPop = document.getElementById('md-notif-pop');
    notifBtn.onclick = () => { notifOpen = !notifOpen; notifPop.hidden = !notifOpen; };
    document.getElementById('md-notif-close').onclick = () => { notifOpen = false; notifPop.hidden = true; };

    const side = document.getElementById('md-sidebar');
    document.getElementById('md-mobile-menu').onclick = () => side.classList.toggle('open');

    // Render active role content
    const box = document.getElementById('md-content');
    if (state.role === 'admin') renderAdminView(box);
    else if (state.role === 'teacher') renderTeacherView(box);
    else if (state.role === 'student') renderStudentView(box);
    else renderParentView(box);
  }

  // =========================================================================
  // ROLE 1: ADMINISTRATION PORTAL
  // =========================================================================
  function renderAdminView(box) {
    if (state.tab === 'dashboard') {
      const todayAbs = state.attendance.filter(a => a.status.startsWith('absent')).length;
      const totalSessions = Math.max(state.students.length * 2, state.attendance.length);
      const presentRate = Math.max(0, Math.min(100, Math.round(((totalSessions - todayAbs) / totalSessions) * 100)));
      box.innerHTML = `
        <div class="md-kpi-grid">
          <div class="md-kpi"><div><small>${t("Nombre total d'élèves", 'Total Students')}</small><strong>${state.students.length}</strong></div><span class="md-kpi-ico">🎓</span></div>
          <div class="md-kpi"><div><small>${t("Nombre d'enseignants", 'Teachers')}</small><strong>${state.teachers.length}</strong></div><span class="md-kpi-ico">👩‍🏫</span></div>
          <div class="md-kpi"><div><small>${t('Nombre de classes', 'Classes')}</small><strong>${state.classes.length}</strong></div><span class="md-kpi-ico">🏫</span></div>
          <div class="md-kpi"><div><small>${t('Taux de présence', 'Attendance Rate')}</small><strong style="color:var(--teal)">${presentRate}%</strong></div><span class="md-kpi-ico">✅</span></div>
          <div class="md-kpi"><div><small>${t('Absences enregistrées', 'Recorded Absences')}</small><strong style="color:var(--red)">${todayAbs}</strong></div><span class="md-kpi-ico">⚠</span></div>
          <div class="md-kpi"><div><small>${t('Évaluations programmées', 'Scheduled Exams')}</small><strong>${state.exams.length}</strong></div><span class="md-kpi-ico">📅</span></div>
          <div class="md-kpi"><div><small>${t('Notes saisies (/20)', 'Grades Entered')}</small><strong>${state.grades.length}</strong></div><span class="md-kpi-ico">📝</span></div>
          <div class="md-kpi"><div><small>${t('Cartes actives', 'Active ID Cards')}</small><strong>${state.students.length}</strong></div><span class="md-kpi-ico">🆔</span></div>
        </div>

        <div class="md-grid-2">
          <div class="md-panel"><h3>${t('Taux de présence par mois (%)', 'Monthly Attendance Rate (%)')}</h3><canvas id="ch-att" height="175"></canvas></div>
          <div class="md-panel"><h3>${t('Répartition des élèves par classe', 'Students by Class')}</h3><canvas id="ch-cls" height="175"></canvas></div>
          <div class="md-panel"><h3>${t('Distribution des notes (/20)', 'Grade Distribution (/20)')}</h3><canvas id="ch-grd" height="175"></canvas></div>
          <div class="md-panel"><h3>${t('Statistiques des absences & retards', 'Absence & Late Breakdown')}</h3><canvas id="ch-abs" height="175"></canvas></div>
        </div>

        <div class="md-grid-2">
          <div class="md-panel">
            <div class="md-panel-head"><h3>📢 ${t('Dernières annonces', 'Recent Announcements')}</h3></div>
            ${state.announcements.slice(0, 4).map(a => `
              <div style="padding:10px 0;border-bottom:1px solid var(--line)">
                <strong>${esc(a.title)}</strong>
                <div style="font-size:12px;color:var(--sub);margin:2px 0">${esc(a.date)} · ${esc(a.author)}</div>
                <p style="font-size:13px;color:var(--sub)">${esc(a.body)}</p>
              </div>
            `).join('')}
          </div>
          <div class="md-panel">
            <div class="md-panel-head"><h3>🗓 ${t('Prochains événements', 'Upcoming Events')}</h3></div>
            ${state.events.map(ev => `
              <div style="padding:10px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:10px">
                <div><strong>${esc(ev.title)}</strong><div style="font-size:12px;color:var(--sub)">${esc(ev.location)}</div></div>
                <span class="md-pill teal">${esc(ev.date)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      if (window.Chart) {
        charts.push(new Chart(document.getElementById('ch-att'), {
          type: 'line',
          data: { labels: ['Sept', 'Oct', 'Nov', 'Déc'], datasets: [{ label: '%', data: [97, 95, 96, presentRate], borderColor: '#0D9488', backgroundColor: 'rgba(13,148,136,.15)', fill: true, tension: 0.35 }] },
          options: { responsive: true, scales: { y: { min: 70, max: 100 } } }
        }));
        charts.push(new Chart(document.getElementById('ch-cls'), {
          type: 'bar',
          data: { labels: state.classes.map(c => c.name), datasets: [{ label: t('Élèves', 'Students'), data: state.classes.map(c => state.students.filter(s => s.classId === c.id).length), backgroundColor: '#1D4ED8', borderRadius: 6 }] },
          options: { responsive: true, plugins: { legend: { display: false } } }
        }));
        const buckets = [0, 0, 0, 0];
        state.grades.forEach(g => {
          if (g.score < 10) buckets[0]++; else if (g.score < 13) buckets[1]++; else if (g.score < 16) buckets[2]++; else buckets[3]++;
        });
        charts.push(new Chart(document.getElementById('ch-grd'), {
          type: 'bar',
          data: { labels: ['< 10/20', '10–12.9', '13–15.9', '16–20/20'], datasets: [{ label: t('Notes', 'Grades'), data: buckets, backgroundColor: ['#EF4444', '#F59E0B', '#3B82F6', '#10B981'], borderRadius: 6 }] },
          options: { responsive: true, plugins: { legend: { display: false } } }
        }));
        const attKeys = ['present', 'late', 'absent_justified', 'absent_unjustified'];
        charts.push(new Chart(document.getElementById('ch-abs'), {
          type: 'doughnut',
          data: { labels: attKeys.map(k => attLabel(k)[0]), datasets: [{ data: attKeys.map(k => state.attendance.filter(a => a.status === k).length), backgroundColor: ['#16A34A', '#F59E0B', '#2563EB', '#DC2626'] }] },
          options: { responsive: true }
        }));
      }
      return;
    }

    if (state.tab === 'students') {
      renderAdminStudents(box);
      return;
    }
    if (state.tab === 'teachers') {
      renderAdminTeachers(box);
      return;
    }
    if (state.tab === 'classes') {
      box.innerHTML = `
        <div class="md-grid-2">
          <div class="md-panel">
            <div class="md-panel-head"><h3>🏫 ${t('Classes & Niveaux', 'Classes & Levels')}</h3></div>
            <table class="md-table" style="min-width:440px">
              <thead><tr><th>${t('Classe', 'Class')}</th><th>${t('Niveau', 'Level')}</th><th>${t('Salle', 'Room')}</th><th>${t('Effectif', 'Students')}</th></tr></thead>
              <tbody>
                ${state.classes.map(c => `
                  <tr>
                    <td><strong>${esc(c.name)}</strong></td>
                    <td>${esc(c.level)}</td>
                    <td>${esc(c.room)}</td>
                    <td><span class="md-pill blue">${state.students.filter(s => s.classId === c.id).length}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="md-panel">
            <div class="md-panel-head"><h3>📘 ${t('Matières & Coefficients (Système /20)', 'Subjects & Coefficients (/20)')}</h3></div>
            <table class="md-table" style="min-width:360px">
              <thead><tr><th>Code</th><th>${t('Matière', 'Subject')}</th><th>${t('Coeff.', 'Coeff.')}</th></tr></thead>
              <tbody>
                ${state.subjects.map(s => `<tr><td><code>${esc(s.code)}</code></td><td><strong>${esc(s.name)}</strong></td><td><span class="md-pill teal">×${s.coeff}</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }
    if (state.tab === 'timetable') {
      renderTimetableModule(box, true);
      return;
    }
    if (state.tab === 'grades') {
      renderGradesModule(box, 'admin');
      return;
    }
    if (state.tab === 'attendance') {
      renderAttendanceModule(box, 'admin');
      return;
    }
    if (state.tab === 'cards') {
      renderStudentCardsAdmin(box);
      return;
    }
    if (state.tab === 'communication') {
      renderCommunicationModule(box, 'admin');
    }
  }

  function renderAdminStudents(box) {
    let q = '';
    let clsFilter = 'all';
    const draw = () => {
      const list = state.students.filter(s => {
        if (clsFilter !== 'all' && s.classId !== clsFilter) return false;
        if (q && !(s.name + ' ' + s.regNo).toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      });
      box.innerHTML = `
        <div class="md-panel">
          <div class="md-panel-head">
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
              <input id="st-search" value="${esc(q)}" placeholder="${t('Rechercher élève ou matricule…', 'Search student or reg no…')}" style="padding:8px 12px;border:1px solid var(--line);border-radius:9px;background:var(--bg)">
              <select id="st-cls-f" style="padding:8px 11px;border:1px solid var(--line);border-radius:9px;background:var(--bg)">
                <option value="all">${t('Toutes les classes', 'All Classes')} (${state.students.length})</option>
                ${state.classes.map(c => `<option value="${c.id}" ${clsFilter === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
              </select>
            </div>
            <button type="button" class="md-btn primary sm" id="st-add-btn">+ ${t('Ajouter un élève', 'Add Student')}</button>
          </div>
          <table class="md-table">
            <thead><tr><th>${t('Matricule', 'Reg No.')}</th><th>${t('Nom complet', 'Full Name')}</th><th>${t('Classe', 'Class')}</th><th>${t('Parent associé', 'Parent')}</th><th>${t('Moyenne /20', 'Avg /20')}</th><th>Actions</th></tr></thead>
            <tbody>
              ${list.map(s => {
                const sum = calcStudentSummary(s.id);
                return `
                  <tr>
                    <td><code>${esc(s.regNo)}</code></td>
                    <td><strong>${esc(s.name)}</strong></td>
                    <td><span class="md-pill blue">${esc(getClass(s.classId)?.name || '—')}</span></td>
                    <td>${esc(getParent(s.parentId)?.name || '—')}</td>
                    <td><strong>${sum.generalAvg !== null ? sum.generalAvg.toFixed(2) + ' / 20' : '—'}</strong></td>
                    <td style="display:flex;gap:6px;flex-wrap:wrap">
                      <button type="button" class="md-btn outline sm" data-sprof="${s.id}">${t('Profil', 'Profile')}</button>
                      <button type="button" class="md-btn outline sm" data-sedit="${s.id}">${t('Modifier', 'Edit')}</button>
                      <button type="button" class="md-btn danger sm" data-sdel="${s.id}">×</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
      box.querySelector('#st-search').oninput = e => { q = e.target.value; draw(); };
      box.querySelector('#st-cls-f').onchange = e => { clsFilter = e.target.value; draw(); };
      box.querySelector('#st-add-btn').onclick = () => openStudentFormModal(null, draw);
      box.querySelectorAll('[data-sprof]').forEach(b => b.onclick = () => openStudentProfileModal(b.dataset.sprof));
      box.querySelectorAll('[data-sedit]').forEach(b => b.onclick = () => openStudentFormModal(b.dataset.sedit, draw));
      box.querySelectorAll('[data-sdel]').forEach(b => {
        b.onclick = () => {
          state.students = state.students.filter(x => x.id !== b.dataset.sdel);
          saveState(); draw();
          toast(t('Élève supprimé de la démonstration.', 'Demo student deleted.'), 'info');
        };
      });
    };
    draw();
  }

  function openStudentFormModal(studentId, onDone) {
    const editing = studentId ? getStudent(studentId) : null;
    const modal = document.getElementById('md-modal');
    document.getElementById('md-modal-body').innerHTML = `
      <h2 id="md-modal-title" style="font-family:var(--font-display);margin-bottom:14px">${editing ? t('Modifier l’élève', 'Edit Student') : t('Nouvel élève (Démo)', 'Add Demo Student')}</h2>
      <form id="md-st-form" class="md-form-grid">
        <div class="md-field"><label>${t('Nom complet *', 'Full Name *')}</label><input id="sf-name" required value="${esc(editing ? editing.name : '')}"></div>
        <div class="md-field"><label>${t('Matricule *', 'Reg. Number *')}</label><input id="sf-reg" required value="${esc(editing ? editing.regNo : 'MAD-2026-' + String(state.students.length + 1).padStart(3, '0'))}"></div>
        <div class="md-field"><label>${t('Classe', 'Class')}</label><select id="sf-cls">${state.classes.map(c => `<option value="${c.id}" ${editing && editing.classId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
        <div class="md-field"><label>${t('Parent associé', 'Parent')}</label><select id="sf-par">${state.parents.map(p => `<option value="${p.id}" ${editing && editing.parentId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>
        <div class="md-field"><label>${t('Date de naissance', 'Date of Birth')}</label><input id="sf-dob" type="date" value="${esc(editing ? editing.dob : '2010-05-15')}"></div>
        <div class="md-field"><label>${t('Année scolaire', 'Academic Year')}</label><select id="sf-yr">${state.school.academicYears.map(y => `<option ${editing && editing.year === y ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
        <div class="md-field full"><button type="submit" class="md-btn primary">${editing ? t('Enregistrer', 'Save') : t('Créer l’élève', 'Add Student')}</button></div>
      </form>
    `;
    document.getElementById('md-st-form').onsubmit = e => {
      e.preventDefault();
      const name = document.getElementById('sf-name').value.trim();
      const regNo = document.getElementById('sf-reg').value.trim();
      const classId = document.getElementById('sf-cls').value;
      const parentId = document.getElementById('sf-par').value;
      const dob = document.getElementById('sf-dob').value;
      const year = document.getElementById('sf-yr').value;
      if (editing) {
        Object.assign(editing, { name, regNo, classId, parentId, dob, year });
      } else {
        state.students.unshift({
          id: 's-' + Date.now(), regNo, name, classId, parentId, dob, year,
          status: 'Actif', avatarColor: '#0D9488',
          documents: [{ title: 'Attestation de scolarité ' + year, date: new Date().toISOString().slice(0, 10), type: 'PDF' }]
        });
      }
      saveState(); modal.close(); onDone();
      toast(t('Dossier élève enregistré.', 'Student record saved.'), 'success');
    };
    modal.showModal();
  }

  function openStudentProfileModal(studentId) {
    const st = getStudent(studentId);
    if (!st) return;
    const sum = calcStudentSummary(st.id);
    const att = state.attendance.filter(a => a.studentId === st.id);
    const modal = document.getElementById('md-modal');
    document.getElementById('md-modal-body').innerHTML = `
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px">
        <div class="md-avatar" style="background:${st.avatarColor};width:58px;height:58px;border-radius:14px">${initials(st.name)}</div>
        <div>
          <h2 id="md-modal-title" style="font-family:var(--font-display)">${esc(st.name)}</h2>
          <div style="font-size:13px;color:var(--sub)">${esc(st.regNo)} · ${esc(getClass(st.classId)?.name || '')} · ${esc(getParent(st.parentId)?.name || '')}</div>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px">
        <span class="md-pill teal">${t('Moyenne générale', 'General Avg')}: ${sum.generalAvg !== null ? sum.generalAvg.toFixed(2) + '/20' : '—'}</span>
        <span class="md-pill red">${t('Absences', 'Absences')}: ${sum.absencesCount}</span>
        <button type="button" class="md-btn primary sm" id="prof-dl-bull">📄 ${t('Bulletin PDF', 'Report Card PDF')}</button>
        <button type="button" class="md-btn outline sm" id="prof-dl-card">🆔 ${t('Carte Scolaire PDF', 'ID Card PDF')}</button>
      </div>
      <h3 style="font-size:14px;margin:12px 0 6px">${t('Notes par matière', 'Grades by Subject')}</h3>
      <table class="md-table" style="min-width:400px">
        <thead><tr><th>${t('Matière', 'Subject')}</th><th>Coeff</th><th>${t('Moyenne', 'Average')}</th></tr></thead>
        <tbody>${sum.bySubject.filter(r => r.count > 0).map(r => `<tr><td>${esc(r.subject.name)}</td><td>${r.subject.coeff}</td><td><strong>${r.avg.toFixed(2)} / 20</strong></td></tr>`).join('')}</tbody>
      </table>
      <h3 style="font-size:14px;margin:14px 0 6px">${t('Historique présences & documents', 'Attendance & Documents')}</h3>
      <p style="font-size:13px;color:var(--sub)">${att.length ? att.map(a => `${a.date} : ${attLabel(a.status)[0]} (${a.note || '—'})`).join(' · ') : t('Aucune absence enregistrée.', 'No absences recorded.')}</p>
    `;
    document.getElementById('prof-dl-bull').onclick = () => downloadReportCardPdf(st, state, calcStudentSummary, lang);
    document.getElementById('prof-dl-card').onclick = () => downloadStudentCardsPdf([st], state, lang);
    modal.showModal();
  }

  function renderAdminTeachers(box) {
    box.innerHTML = `
      <div class="md-panel">
        <div class="md-panel-head">
          <h3>👩‍🏫 ${t('Corps enseignant', 'Teachers Directory')} (${state.teachers.length})</h3>
          <button type="button" class="md-btn primary sm" id="tc-add-btn">+ ${t('Ajouter un enseignant', 'Add Teacher')}</button>
        </div>
        <table class="md-table">
          <thead><tr><th>${t('Nom', 'Name')}</th><th>${t('Spécialité', 'Specialization')}</th><th>${t('Classes', 'Classes')}</th><th>Contact (${t('Démo', 'Demo')})</th></tr></thead>
          <tbody>
            ${state.teachers.map(tc => `
              <tr>
                <td><strong>${esc(tc.name)}</strong></td>
                <td>${esc(tc.specialty)}</td>
                <td>${tc.classIds.map(cid => `<span class="md-pill blue" style="margin-right:4px">${esc(getClass(cid)?.name || cid)}</span>`).join('')}</td>
                <td>${esc(tc.email)}<br><small style="color:var(--sub)">${esc(tc.phone)}</small></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    box.querySelector('#tc-add-btn').onclick = () => {
      const modal = document.getElementById('md-modal');
      document.getElementById('md-modal-body').innerHTML = `
        <h2 id="md-modal-title" style="font-family:var(--font-display);margin-bottom:14px">${t('Nouvel enseignant (Démo)', 'Add Teacher (Demo)')}</h2>
        <form id="tc-form" class="md-form-grid">
          <div class="md-field"><label>${t('Nom complet *', 'Full Name *')}</label><input id="tf-name" required placeholder="Prof. Amine Ziani"></div>
          <div class="md-field"><label>${t('Spécialité *', 'Specialty *')}</label><input id="tf-spec" required placeholder="Mathématiques"></div>
          <div class="md-field"><label>Email</label><input id="tf-email" value="prof.demo@madrasti-demo.local"></div>
          <div class="md-field"><label>${t('Téléphone', 'Phone')}</label><input id="tf-phone" value="0600-110099"></div>
          <div class="md-field full"><button type="submit" class="md-btn primary">${t('Enregistrer', 'Save Teacher')}</button></div>
        </form>
      `;
      document.getElementById('tc-form').onsubmit = e => {
        e.preventDefault();
        state.teachers.push({
          id: 't-' + Date.now(),
          name: document.getElementById('tf-name').value.trim(),
          specialty: document.getElementById('tf-spec').value.trim(),
          subjectIds: ['sub1'], classIds: ['c1'],
          email: document.getElementById('tf-email').value.trim(),
          phone: document.getElementById('tf-phone').value.trim()
        });
        saveState(); modal.close(); renderAdminTeachers(box);
        toast(t('Enseignant ajouté.', 'Teacher added.'), 'success');
      };
      modal.showModal();
    };
  }

  // =========================================================================
  // TIMETABLE WITH CONFLICT DETECTION (Admin editable / Others read-only scoped)
  // =========================================================================
  function renderTimetableModule(box, canEdit, scopedClassId = null, scopedTeacherId = null) {
    let filterClass = scopedClassId || 'c1';
    const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

    const draw = () => {
      const slots = state.timetable.filter(s => {
        if (scopedTeacherId) return s.teacherId === scopedTeacherId;
        if (scopedClassId) return s.classId === scopedClassId;
        return filterClass === 'all' || s.classId === filterClass;
      });
      box.innerHTML = `
        <div class="md-panel">
          <div class="md-panel-head">
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <h3>🗓 ${t('Emploi du temps hebdomadaire', 'Weekly Timetable')}</h3>
              ${!scopedClassId && !scopedTeacherId ? `
                <select id="tt-cls-sel" style="padding:7px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg)">
                  <option value="all" ${filterClass === 'all' ? 'selected' : ''}>${t('Toutes les classes', 'All Classes')}</option>
                  ${state.classes.map(c => `<option value="${c.id}" ${filterClass === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                </select>
              ` : ''}
            </div>
            <div style="display:flex;gap:8px" class="no-print">
              ${canEdit ? `<button type="button" class="md-btn primary sm" id="tt-add-btn">+ ${t('Ajouter une séance', 'Add Session')}</button>` : ''}
              <button type="button" class="md-btn outline sm" onclick="window.print()">🖨 ${t('Imprimer', 'Print')}</button>
            </div>
          </div>

          <div class="md-tt-grid">
            ${days.map(day => {
              const daySlots = slots.filter(s => s.day === day).sort((a, b) => a.start.localeCompare(b.start));
              return `
                <div class="md-tt-day">
                  <h4>${day}</h4>
                  ${daySlots.map(sl => `
                    <div class="md-tt-slot">
                      <span class="md-pill teal" style="margin-bottom:4px">${esc(sl.start)} – ${esc(sl.end)}</span>
                      <strong>${esc(getSubject(sl.subjectId)?.name || '')}</strong>
                      <div style="color:var(--sub)">${esc(getClass(sl.classId)?.name || '')} · ${esc(sl.room)}</div>
                      <div style="color:var(--muted);font-size:11px">${esc(getTeacher(sl.teacherId)?.name || '')}</div>
                      ${canEdit ? `<button type="button" class="md-btn danger sm no-print" style="margin-top:6px;min-height:24px;padding:0 8px" data-ttdel="${sl.id}">×</button>` : ''}
                    </div>
                  `).join('') || `<p style="font-size:12px;color:var(--muted);text-align:center;padding:14px 0">—</p>`}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      const sel = box.querySelector('#tt-cls-sel');
      if (sel) sel.onchange = e => { filterClass = e.target.value; draw(); };
      const addBtn = box.querySelector('#tt-add-btn');
      if (addBtn) addBtn.onclick = () => openTimetableModal(draw);
      box.querySelectorAll('[data-ttdel]').forEach(b => {
        b.onclick = () => {
          state.timetable = state.timetable.filter(x => x.id !== b.dataset.ttdel);
          saveState(); draw();
          toast(t('Séance supprimée.', 'Session removed.'), 'info');
        };
      });
    };
    draw();
  }

  function openTimetableModal(onDone) {
    const modal = document.getElementById('md-modal');
    document.getElementById('md-modal-body').innerHTML = `
      <h2 id="md-modal-title" style="font-family:var(--font-display);margin-bottom:10px">${t('Planifier une séance (avec détection de conflits)', 'Schedule Session (with Conflict Detection)')}</h2>
      <p style="font-size:13px;color:var(--sub);margin-bottom:14px">${t('Astuce démo : essayez Lundi 08:30–10:30 avec 2BAC-SM-A ou Prof. Karim Benali pour voir la détection automatique de conflit.', 'Demo tip: try Lundi 08:30–10:30 with 2BAC-SM-A or Prof. Karim Benali to trigger live conflict detection.')}</p>
      <form id="tt-form" class="md-form-grid">
        <div class="md-field"><label>${t('Jour', 'Day')}</label><select id="ttf-day">${['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'].map(d => `<option>${d}</option>`).join('')}</select></div>
        <div class="md-field"><label>${t('Classe', 'Class')}</label><select id="ttf-cls">${state.classes.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
        <div class="md-field"><label>${t('Matière', 'Subject')}</label><select id="ttf-sub">${state.subjects.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>
        <div class="md-field"><label>${t('Enseignant', 'Teacher')}</label><select id="ttf-tc">${state.teachers.map(tc => `<option value="${tc.id}">${esc(tc.name)}</option>`).join('')}</select></div>
        <div class="md-field"><label>${t('Début', 'Start')}</label><input id="ttf-start" type="time" value="08:30" required></div>
        <div class="md-field"><label>${t('Fin', 'End')}</label><input id="ttf-end" type="time" value="10:30" required></div>
        <div class="md-field full"><label>${t('Salle', 'Classroom')}</label><input id="ttf-room" value="Salle B-101" required></div>
        <div id="tt-conflict-box" class="md-field full"></div>
        <div class="md-field full"><button type="submit" class="md-btn primary">${t('Valider la séance', 'Save Session')}</button></div>
      </form>
    `;
    document.getElementById('tt-form').onsubmit = e => {
      e.preventDefault();
      const entry = {
        id: 'tt-' + Date.now(),
        day: document.getElementById('ttf-day').value,
        classId: document.getElementById('ttf-cls').value,
        subjectId: document.getElementById('ttf-sub').value,
        teacherId: document.getElementById('ttf-tc').value,
        start: document.getElementById('ttf-start').value,
        end: document.getElementById('ttf-end').value,
        room: document.getElementById('ttf-room').value.trim()
      };
      const conflict = detectTimetableConflict(entry);
      if (conflict) {
        document.getElementById('tt-conflict-box').innerHTML = `<div style="background:rgba(220,38,38,.12);border:1px solid var(--red);color:var(--red);padding:10px 12px;border-radius:9px;font-size:13px">⚠ ${esc(conflict)}</div>`;
        toast(t('Conflit d’horaire détecté !', 'Scheduling conflict detected!'), 'error');
        return;
      }
      state.timetable.push(entry);
      saveState(); modal.close(); onDone();
      toast(t('Séance ajoutée à l’emploi du temps !', 'Session added to timetable!'), 'success');
    };
    modal.showModal();
  }

  // =========================================================================
  // GRADES & REPORT CARDS MODULE (Shared Admin / Teacher)
  // =========================================================================
  function renderGradesModule(box, mode) {
    const tc = mode === 'teacher' ? getTeacher(state.activeTeacherId) : null;
    const allowedClasses = tc ? state.classes.filter(c => tc.classIds.includes(c.id)) : state.classes;
    const allowedSubjects = tc ? state.subjects.filter(s => tc.subjectIds.includes(s.id)) : state.subjects;
    let selClass = allowedClasses[0]?.id || 'c1';

    const draw = () => {
      const students = state.students.filter(s => s.classId === selClass);
      const clsAvgs = students.map(s => calcStudentSummary(s.id).generalAvg).filter(v => v !== null);
      const classMean = clsAvgs.length ? (clsAvgs.reduce((a, b) => a + b, 0) / clsAvgs.length).toFixed(2) : '—';

      box.innerHTML = `
        <div class="md-panel">
          <div class="md-panel-head">
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <h3>📝 ${t('Saisie des notes (/20) & Bulletins', 'Grade Entry (/20) & Report Cards')}</h3>
              <select id="gr-cls" style="padding:7px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg)">
                ${allowedClasses.map(c => `<option value="${c.id}" ${selClass === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
              </select>
              <span class="md-pill teal">${t('Moyenne classe', 'Class Avg')}: ${classMean} / 20</span>
            </div>
          </div>

          <form id="gr-add-form" class="md-form-grid" style="background:var(--bg);padding:14px;border-radius:12px;margin-bottom:18px">
            <div class="md-field"><label>${t('Élève', 'Student')}</label><select id="gf-st">${students.map(s => `<option value="${s.id}">${esc(s.name)} (${esc(s.regNo)})</option>`).join('')}</select></div>
            <div class="md-field"><label>${t('Matière', 'Subject')}</label><select id="gf-sub">${allowedSubjects.map(s => `<option value="${s.id}">${esc(s.name)} (Coeff ${s.coeff})</option>`).join('')}</select></div>
            <div class="md-field"><label>${t('Type d’évaluation', 'Assessment Type')}</label><select id="gf-type"><option>Contrôle continu</option><option>Examen</option></select></div>
            <div class="md-field"><label>${t('Note / 20 *', 'Score / 20 *')}</label><input id="gf-score" type="number" min="0" max="20" step="0.25" value="17.5" required></div>
            <div class="md-field"><label>${t('Intitulé', 'Title')}</label><input id="gf-title" value="Contrôle continu n°3" required></div>
            <div class="md-field" style="align-self:end"><button type="submit" class="md-btn primary">+ ${t('Enregistrer la note (Sync live)', 'Save Grade (Live Sync)')}</button></div>
          </form>

          <table class="md-table">
            <thead><tr><th>${t('Élève', 'Student')}</th><th>${t('Dernière note', 'Latest Grade')}</th><th>${t('Moyenne pondérée /20', 'Weighted Avg /20')}</th><th>${t('Bulletin PDF', 'Report Card')}</th></tr></thead>
            <tbody>
              ${students.map(st => {
                const sum = calcStudentSummary(st.id);
                const latest = state.grades.filter(g => g.studentId === st.id).slice(-1)[0];
                return `
                  <tr>
                    <td><strong>${esc(st.name)}</strong><br><small style="color:var(--sub)">${esc(st.regNo)}</small></td>
                    <td>${latest ? `${esc(getSubject(latest.subjectId)?.code || '')}: <strong>${latest.score}/20</strong> (${esc(latest.title)})` : '—'}</td>
                    <td><span class="md-pill ${sum.generalAvg >= 14 ? 'green' : sum.generalAvg >= 10 ? 'blue' : 'red'}">${sum.generalAvg !== null ? sum.generalAvg.toFixed(2) + ' / 20' : '—'}</span></td>
                    <td><button type="button" class="md-btn outline sm" data-bull="${st.id}">📄 PDF ↓</button></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;

      box.querySelector('#gr-cls').onchange = e => { selClass = e.target.value; draw(); };
      box.querySelector('#gr-add-form').onsubmit = e => {
        e.preventDefault();
        const studentId = document.getElementById('gf-st').value;
        const subjectId = document.getElementById('gf-sub').value;
        const type = document.getElementById('gf-type').value;
        const score = Math.min(20, Math.max(0, Number(document.getElementById('gf-score').value)));
        const title = document.getElementById('gf-title').value.trim();
        const st = getStudent(studentId);
        state.grades.push({
          id: 'g-' + Date.now(), studentId, classId: st.classId, subjectId,
          teacherId: tc ? tc.id : 't1', type, title, score, max: 20, date: new Date().toISOString().slice(0, 10)
        });
        pushNotification({
          text: `${t('Nouvelle note', 'New grade')} : ${st.name} — ${getSubject(subjectId)?.name} : ${score}/20 (${title})`,
          targetClasses: [st.classId], targetRoles: ['admin', 'student', 'parent'], studentId: st.id
        });
        saveState(); draw();
        toast(t(`Note ${score}/20 enregistrée et synchronisée avec l’élève, le parent et l’admin !`, `Grade ${score}/20 saved and synced across Student, Parent & Admin!`), 'success');
      };
      box.querySelectorAll('[data-bull]').forEach(b => {
        b.onclick = () => downloadReportCardPdf(getStudent(b.dataset.bull), state, calcStudentSummary, lang);
      });
    };
    draw();
  }

  // =========================================================================
  // ATTENDANCE MODULE (Syncs Absences to Admin, Student & Parent Notification!)
  // =========================================================================
  function renderAttendanceModule(box, mode) {
    const tc = mode === 'teacher' ? getTeacher(state.activeTeacherId) : null;
    const allowedClasses = tc ? state.classes.filter(c => tc.classIds.includes(c.id)) : state.classes;
    let selClass = allowedClasses[0]?.id || 'c1';

    const draw = () => {
      const students = state.students.filter(s => s.classId === selClass);
      const records = state.attendance.filter(a => a.classId === selClass);

      box.innerHTML = `
        <div class="md-panel">
          <div class="md-panel-head">
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <h3>✅ ${t('Gestion des présences & absences', 'Attendance & Absence Tracking')}</h3>
              <select id="att-cls" style="padding:7px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg)">
                ${allowedClasses.map(c => `<option value="${c.id}" ${selClass === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
              </select>
            </div>
            <button type="button" class="md-btn outline sm no-print" onclick="window.print()">🖨 ${t('Rapport imprimable', 'Print Report')}</button>
          </div>

          <form id="att-form" class="md-form-grid" style="background:var(--bg);padding:14px;border-radius:12px;margin-bottom:18px">
            <div class="md-field"><label>${t('Élève', 'Student')}</label><select id="af-st">${students.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>
            <div class="md-field"><label>${t('Statut', 'Status')}</label>
              <select id="af-status">
                <option value="present">${t('Présent', 'Present')}</option>
                <option value="absent_unjustified">${t('Absence non justifiée', 'Unjustified Absence')}</option>
                <option value="absent_justified">${t('Absence justifiée', 'Justified Absence')}</option>
                <option value="late">${t('En retard', 'Late')}</option>
              </select>
            </div>
            <div class="md-field"><label>${t('Date', 'Date')}</label><input id="af-date" type="date" value="${new Date().toISOString().slice(0, 10)}" required></div>
            <div class="md-field"><label>${t('Motif / Remarque', 'Note')}</label><input id="af-note" placeholder="${t('ex. Séance 08h30', 'e.g., 08:30 session')}"></div>
            <div class="md-field full"><button type="submit" class="md-btn primary">${t('Enregistrer la présence (Notifier parent & admin)', 'Save Attendance (Notify Parent & Admin)')}</button></div>
          </form>

          <table class="md-table">
            <thead><tr><th>Date</th><th>${t('Élève', 'Student')}</th><th>${t('Statut', 'Status')}</th><th>${t('Remarque', 'Note')}</th></tr></thead>
            <tbody>
              ${records.slice().reverse().map(a => {
                const [lbl, tone] = attLabel(a.status);
                return `<tr><td>${esc(a.date)}</td><td><strong>${esc(getStudent(a.studentId)?.name || '—')}</strong></td><td><span class="md-pill ${tone}">${lbl}</span></td><td>${esc(a.note || '—')}</td></tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;

      box.querySelector('#att-cls').onchange = e => { selClass = e.target.value; draw(); };
      box.querySelector('#att-form').onsubmit = e => {
        e.preventDefault();
        const studentId = document.getElementById('af-st').value;
        const status = document.getElementById('af-status').value;
        const date = document.getElementById('af-date').value;
        const note = document.getElementById('af-note').value.trim();
        const st = getStudent(studentId);
        state.attendance.push({ id: 'att-' + Date.now(), studentId, classId: st.classId, date, status, note });
        if (status !== 'present') {
          pushNotification({
            text: `${attLabel(status)[0]} — ${st.name} (${getClass(st.classId)?.name}) le ${date}${note ? ' · ' + note : ''}`,
            targetClasses: [st.classId], targetRoles: ['admin', 'student', 'parent'], studentId: st.id
          });
        }
        saveState(); draw();
        toast(t('Présence enregistrée et synchronisée !', 'Attendance recorded & synced!'), 'success');
      };
    };
    draw();
  }

  // =========================================================================
  // STUDENT CARDS MODULE (Section 19 — Admin Studio 85.6x54mm Recto/Verso + QR Verify)
  // =========================================================================
  function renderStudentCardsAdmin(box) {
    const classStudents = state.students.filter(s => cardFilterClass === 'all' || s.classId === cardFilterClass);
    if (!selectedCardStudentIds.length && classStudents.length) selectedCardStudentIds = [classStudents[0].id];
    const previewStudent = getStudent(selectedCardStudentIds[0]) || classStudents[0] || state.students[0];
    const previewCls = getClass(previewStudent.classId);
    const qrImg = qrDataUrl(qrPayload(previewStudent, previewCls));

    box.innerHTML = `
      <div class="md-panel">
        <div class="md-panel-head">
          <div>
            <h3>🆔 ${t('Gestion des cartes scolaires (Format ISO 85,6 × 54 mm)', 'Student ID Card Studio (85.6 × 54 mm)')}</h3>
            <p style="font-size:13px;color:var(--sub)">${t('Sélectionnez un ou plusieurs élèves, prévisualisez le recto/verso et exportez en PDF haute précision.', 'Select one or multiple students, preview front/back, print, or export physical-scale PDF cards.')}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap" class="no-print">
            <button type="button" class="md-btn outline sm" id="card-verify-btn">🔍 ${t('Vérifier QR', 'Verify QR')}</button>
            <button type="button" class="md-btn outline sm" onclick="window.print()">🖨 ${t('Imprimer', 'Print')}</button>
            <button type="button" class="md-btn primary sm" id="card-dl-pdf">📄 ${t('Télécharger PDF', 'Download PDF')} (${selectedCardStudentIds.length})</button>
          </div>
        </div>

        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:18px" class="no-print">
          <select id="card-yr" style="padding:8px 11px;border:1px solid var(--line);border-radius:9px;background:var(--bg)">
            ${state.school.academicYears.map(y => `<option value="${y}" ${cardFilterYear === y ? 'selected' : ''}>${t('Année', 'Year')} ${y}</option>`).join('')}
          </select>
          <select id="card-cls" style="padding:8px 11px;border:1px solid var(--line);border-radius:9px;background:var(--bg)">
            <option value="all" ${cardFilterClass === 'all' ? 'selected' : ''}>${t('Toutes les classes', 'All Classes')}</option>
            ${state.classes.map(c => `<option value="${c.id}" ${cardFilterClass === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
          <button type="button" class="md-btn outline sm" id="card-sel-all">${t('Tout sélectionner', 'Select All')}</button>
        </div>

        <div class="md-card-stage">
          <!-- RECTO -->
          <div>
            <small style="display:block;font-weight:700;color:var(--sub);margin-bottom:6px">RECTO · 85.6 × 54 mm</small>
            <div class="md-phys-card">
              <div class="md-phys-front-head">
                <div><strong>${esc(state.school.name)}</strong><small>CARTE D’ÉLÈVE · ${esc(cardFilterYear)}</small></div>
                <span style="font-size:18px">🎓</span>
              </div>
              <div class="md-phys-front-body">
                <div class="md-avatar" style="background:${previewStudent.avatarColor}">${initials(previewStudent.name)}</div>
                <div class="md-phys-meta">
                  <h4>${esc(previewStudent.name)}</h4>
                  <div><strong>N° :</strong> ${esc(previewStudent.regNo)}</div>
                  <div><strong>${t('Classe', 'Class')} :</strong> ${esc(previewCls?.name || '')}</div>
                  <div>${esc(previewCls?.level || '')}</div>
                </div>
                <div class="md-phys-qr">
                  ${qrImg ? `<img src="${qrImg}" alt="QR Code">` : ''}
                  <small>QR DÉMO</small>
                </div>
              </div>
              <div class="md-phys-front-foot">
                <span>MADRASTI · ${esc(state.school.city)}</span>
                <span style="color:#16A34A">● ${esc(previewStudent.status)}</span>
              </div>
            </div>
          </div>

          <!-- VERSO -->
          <div>
            <small style="display:block;font-weight:700;color:var(--sub);margin-bottom:6px">VERSO · 85.6 × 54 mm</small>
            <div class="md-phys-card">
              <div class="md-phys-back">
                <div>
                  <h5>${esc(state.school.name)}</h5>
                  <p>${esc(state.school.address)}<br>${esc(state.school.phone)} · ${esc(state.school.email)}</p>
                </div>
                <p>${t(
                  `Carte strictement personnelle valable pour l'année scolaire ${cardFilterYear}. En cas de perte, prière de la rapporter au secrétariat de l'établissement.`,
                  `Strictly personal card valid for academic year ${cardFilterYear}. If found, please return to the school administration office.`
                )}</p>
                <div class="md-stamp-row">
                  <div class="md-stamp">${t('Cachet &<br>Signature', 'Official Stamp<br>& Signature')}</div>
                  <div style="text-align:right">
                    <div style="font-family:monospace;letter-spacing:2px;font-weight:700;font-size:11px">||| || ||| |||| ||</div>
                    <small style="font-size:9px;color:#475569">${esc(previewStudent.regNo)}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style="margin-top:22px" class="no-print">
          <h4 style="font-family:var(--font-display);margin-bottom:10px">${t('Sélection des élèves pour impression / export lot', 'Select Students for Preview or Batch PDF Export')}</h4>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;max-height:240px;overflow-y:auto">
            ${classStudents.map(st => `
              <label style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:9px;border:1px solid var(--line);background:var(--bg);cursor:pointer;font-size:13px">
                <input type="checkbox" class="card-st-cb" value="${st.id}" ${selectedCardStudentIds.includes(st.id) ? 'checked' : ''} style="accent-color:var(--blue)">
                <span><strong>${esc(st.name)}</strong><br><small style="color:var(--sub)">${esc(st.regNo)} · ${esc(getClass(st.classId)?.name || '')}</small></span>
              </label>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    box.querySelector('#card-yr').onchange = e => { cardFilterYear = e.target.value; renderStudentCardsAdmin(box); };
    box.querySelector('#card-cls').onchange = e => {
      cardFilterClass = e.target.value;
      const first = state.students.find(s => cardFilterClass === 'all' || s.classId === cardFilterClass);
      selectedCardStudentIds = first ? [first.id] : [];
      renderStudentCardsAdmin(box);
    };
    box.querySelector('#card-sel-all').onclick = () => {
      selectedCardStudentIds = classStudents.map(s => s.id);
      renderStudentCardsAdmin(box);
    };
    box.querySelectorAll('.card-st-cb').forEach(cb => {
      cb.onchange = () => {
        if (cb.checked && !selectedCardStudentIds.includes(cb.value)) selectedCardStudentIds.unshift(cb.value);
        if (!cb.checked) selectedCardStudentIds = selectedCardStudentIds.filter(x => x !== cb.value);
        if (!selectedCardStudentIds.length) selectedCardStudentIds = [cb.value];
        renderStudentCardsAdmin(box);
      };
    });
    box.querySelector('#card-verify-btn').onclick = () => openCardVerificationModal(previewStudent.regNo);
    box.querySelector('#card-dl-pdf').onclick = () => {
      const list = selectedCardStudentIds.map(id => getStudent(id)).filter(Boolean).map(s => ({ ...s, year: cardFilterYear }));
      downloadStudentCardsPdf(list, state, lang);
    };
  }

  function openCardVerificationModal(initialCode = 'MAD-2026-001') {
    const modal = document.getElementById('md-modal');
    const renderVerify = code => {
      const clean = String(code || '').trim().toUpperCase();
      const found = state.students.find(s => clean.includes(s.regNo.toUpperCase()));
      const cls = found ? getClass(found.classId) : null;
      document.getElementById('md-modal-body').innerHTML = `
        <span class="md-pill teal" style="margin-bottom:8px">${t('Vérification Simulée de Carte Scolaire', 'Simulated Student Card Verification')}</span>
        <h2 id="md-modal-title" style="font-family:var(--font-display);margin-bottom:12px">${t('Contrôle d’authenticité QR', 'QR Code Verification')}</h2>
        <form id="ver-form" style="display:flex;gap:8px;margin-bottom:16px">
          <input id="ver-code" value="${esc(code)}" placeholder="MAD-2026-001" style="flex:1;padding:9px 12px;border:1px solid var(--line);border-radius:9px;background:var(--bg)">
          <button type="submit" class="md-btn primary">${t('Vérifier', 'Verify')}</button>
        </form>
        ${found ? `
          <div style="border:2px solid var(--green);background:rgba(22,163,74,.08);border-radius:14px;padding:18px;display:flex;gap:14px;align-items:center">
            <div class="md-avatar" style="background:${found.avatarColor};width:56px;height:56px;border-radius:50%">${initials(found.name)}</div>
            <div>
              <span class="md-pill green">✓ ${t('CARTE VALIDE & ACTIVE (DÉMO)', 'VALID & ACTIVE CARD (DEMO)')}</span>
              <h3 style="margin-top:6px">${esc(found.name)}</h3>
              <div style="font-size:13px;color:var(--sub)">${esc(found.regNo)} · ${esc(cls?.name || '')} · ${esc(found.year)}</div>
            </div>
          </div>
        ` : `<div style="border:1px solid var(--red);background:rgba(220,38,38,.08);color:var(--red);border-radius:12px;padding:14px">${t('Aucun dossier élève trouvé pour ce code (essayez MAD-2026-001).', 'No demo student record matched this code (try MAD-2026-001).')}</div>`}
      `;
      document.getElementById('ver-form').onsubmit = e => {
        e.preventDefault();
        renderVerify(document.getElementById('ver-code').value);
      };
    };
    renderVerify(initialCode);
    modal.showModal();
  }

  // =========================================================================
  // COMMUNICATION, ANNOUNCEMENTS (1 / Multi / All Classes), EVENTS & EXAMS
  // =========================================================================
  function renderCommunicationModule(box, mode) {
    const tc = mode === 'teacher' ? getTeacher(state.activeTeacherId) : null;
    const allowedClasses = tc ? state.classes.filter(c => tc.classIds.includes(c.id)) : state.classes;
    const allowedSubjects = tc ? state.subjects.filter(s => tc.subjectIds.includes(s.id)) : state.subjects;

    box.innerHTML = `
      <div class="md-grid-2">
        <div class="md-panel">
          <h3 style="margin-bottom:12px">📢 ${t('Publier une annonce ciblée', 'Publish Targeted Announcement')}</h3>
          <form id="ann-form" class="md-form-grid">
            <div class="md-field full"><label>${t('Titre *', 'Title *')}</label><input id="an-title" required placeholder="${t('ex. Sortie pédagogique ou réunion', 'e.g., Term 1 review meeting')}"></div>
            <div class="md-field full"><label>${t('Message *', 'Message *')}</label><textarea id="an-body" rows="3" required></textarea></div>
            <div class="md-field full">
              <label>${t('Classes ciblées (1, plusieurs ou toutes)', 'Target Classes (single, multiple, or all)')}</label>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px">
                ${mode === 'admin' ? `<label><input type="checkbox" id="an-all" value="ALL" checked> <strong>${t('Toutes les classes', 'All Classes')}</strong></label>` : ''}
                ${allowedClasses.map(c => `<label><input type="checkbox" class="an-cls" value="${c.id}" ${mode === 'teacher' ? 'checked' : ''}> ${esc(c.name)}</label>`).join('')}
              </div>
            </div>
            <div class="md-field full"><button type="submit" class="md-btn primary">${t('Publier & Notifier', 'Publish & Notify')}</button></div>
          </form>
        </div>

        <div class="md-panel">
          <h3 style="margin-bottom:12px">📅 ${t('Programmer un examen', 'Schedule an Examination')}</h3>
          <form id="ex-form" class="md-form-grid">
            <div class="md-field"><label>${t('Classe', 'Class')}</label><select id="ex-cls">${allowedClasses.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
            <div class="md-field"><label>${t('Matière', 'Subject')}</label><select id="ex-sub">${allowedSubjects.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>
            <div class="md-field full"><label>${t('Intitulé *', 'Title *')}</label><input id="ex-title" required placeholder="Contrôle Surveillé n°4"></div>
            <div class="md-field"><label>Date *</label><input id="ex-date" type="date" value="2026-12-28" required></div>
            <div class="md-field"><label>${t('Horaire & Salle', 'Time & Room')}</label><input id="ex-room" value="08:30 – 10:30 · Salle B-101"></div>
            <div class="md-field full"><button type="submit" class="md-btn teal">${t('Ajouter au calendrier', 'Schedule Exam')}</button></div>
          </form>
        </div>
      </div>

      <div class="md-panel">
        <h3 style="margin-bottom:10px">${t('Historique des annonces', 'Announcements Feed')} (${state.announcements.length})</h3>
        ${state.announcements.map(a => `
          <div style="padding:10px 0;border-bottom:1px solid var(--line)">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <strong>${esc(a.title)}</strong>
              <span class="md-pill blue">${a.targetClasses.includes('ALL') ? t('Toutes classes', 'All Classes') : a.targetClasses.map(id => getClass(id)?.name || id).join(', ')}</span>
            </div>
            <small style="color:var(--sub)">${esc(a.date)} · ${esc(a.author)}</small>
            <p style="font-size:13.5px;margin-top:4px">${esc(a.body)}</p>
          </div>
        `).join('')}
      </div>
    `;

    box.querySelector('#ann-form').onsubmit = e => {
      e.preventDefault();
      const title = document.getElementById('an-title').value.trim();
      const body = document.getElementById('an-body').value.trim();
      const allCb = document.getElementById('an-all');
      const chosen = [...box.querySelectorAll('.an-cls:checked')].map(c => c.value);
      const targets = (allCb && allCb.checked) || !chosen.length ? ['ALL'] : chosen;
      state.announcements.unshift({
        id: 'an-' + Date.now(), date: new Date().toISOString().slice(0, 10),
        author: tc ? tc.name : 'Administration', title, body, targetClasses: targets
      });
      pushNotification({ text: `${t('Annonce', 'Announcement')}: ${title}`, targetClasses: targets, targetRoles: ['admin', 'teacher', 'student', 'parent'] });
      saveState(); renderCommunicationModule(box, mode);
      toast(t('Annonce publiée et envoyée aux centres de notifications ciblés !', 'Announcement published to targeted notification centers!'), 'success');
    };

    box.querySelector('#ex-form').onsubmit = e => {
      e.preventDefault();
      const classId = document.getElementById('ex-cls').value;
      const subjectId = document.getElementById('ex-sub').value;
      const title = document.getElementById('ex-title').value.trim();
      const date = document.getElementById('ex-date').value;
      const room = document.getElementById('ex-room').value.trim();
      state.exams.unshift({ id: 'ex-' + Date.now(), classId, subjectId, teacherId: tc ? tc.id : 't1', title, date, time: room.split('·')[0] || '08:30', room });
      pushNotification({ text: `${t('Examen programmé', 'Exam scheduled')}: ${title} (${getClass(classId)?.name}) — ${date}`, targetClasses: [classId], targetRoles: ['admin', 'student', 'parent'] });
      saveState();
      toast(t('Examen ajouté au calendrier !', 'Exam added to calendar!'), 'success');
      e.target.reset();
    };
  }

  // =========================================================================
  // ROLE 2: TEACHER PORTAL (Scoped to Prof. Karim Benali)
  // =========================================================================
  function renderTeacherView(box) {
    const tc = getTeacher(state.activeTeacherId);
    const myClasses = state.classes.filter(c => tc.classIds.includes(c.id));
    const myStudents = state.students.filter(s => tc.classIds.includes(s.classId));
    const mySlots = state.timetable.filter(sl => sl.teacherId === tc.id);

    if (state.tab === 'dashboard') {
      box.innerHTML = `
        <div class="md-kpi-grid">
          <div class="md-kpi"><div><small>${t('Mes classes', 'My Classes')}</small><strong>${myClasses.length}</strong></div><span class="md-kpi-ico">🏫</span></div>
          <div class="md-kpi"><div><small>${t('Mes élèves', 'My Students')}</small><strong>${myStudents.length}</strong></div><span class="md-kpi-ico">🎓</span></div>
          <div class="md-kpi"><div><small>${t('Séances / semaine', 'Weekly Sessions')}</small><strong>${mySlots.length}</strong></div><span class="md-kpi-ico">🗓</span></div>
          <div class="md-kpi"><div><small>${t('Devoirs publiés', 'Active Homework')}</small><strong>${state.homework.filter(h => h.teacherId === tc.id).length}</strong></div><span class="md-kpi-ico">📚</span></div>
        </div>
        <div class="md-grid-2">
          <div class="md-panel">
            <h3>🗓 ${t('Mes prochaines séances', 'My Weekly Sessions')}</h3>
            ${mySlots.map(sl => `
              <div style="padding:10px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:8px">
                <div><strong>${esc(sl.day)} · ${esc(sl.start)}–${esc(sl.end)}</strong><div style="font-size:12.5px;color:var(--sub)">${esc(getSubject(sl.subjectId)?.name || '')} · ${esc(sl.room)}</div></div>
                <span class="md-pill blue">${esc(getClass(sl.classId)?.name || '')}</span>
              </div>
            `).join('')}
          </div>
          <div class="md-panel">
            <h3>📊 ${t('Performance de mes classes', 'My Classes Performance')}</h3>
            ${myClasses.map(c => {
              const sts = state.students.filter(s => s.classId === c.id);
              const avgs = sts.map(s => calcStudentSummary(s.id).generalAvg).filter(Boolean);
              const mean = avgs.length ? (avgs.reduce((a, b) => a + b, 0) / avgs.length).toFixed(2) : '—';
              return `<div style="padding:12px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between">
                <div><strong>${esc(c.name)}</strong><div style="font-size:12px;color:var(--sub)">${sts.length} ${t('élèves', 'students')}</div></div>
                <span class="md-pill teal">${mean} / 20</span>
              </div>`;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }
    if (state.tab === 'my-classes') {
      box.innerHTML = myClasses.map(c => {
        const sts = state.students.filter(s => s.classId === c.id);
        return `
          <div class="md-panel">
            <div class="md-panel-head"><h3>${esc(c.name)} — ${esc(c.level)}</h3><span class="md-pill blue">${sts.length} ${t('élèves', 'students')}</span></div>
            <table class="md-table" style="min-width:440px">
              <thead><tr><th>${t('Matricule', 'Reg No')}</th><th>${t('Élève', 'Student')}</th><th>${t('Moyenne /20', 'Avg /20')}</th></tr></thead>
              <tbody>${sts.map(s => `<tr><td><code>${esc(s.regNo)}</code></td><td><strong>${esc(s.name)}</strong></td><td>${calcStudentSummary(s.id).generalAvg?.toFixed(2) || '—'} / 20</td></tr>`).join('')}</tbody>
            </table>
          </div>
        `;
      }).join('');
      return;
    }
    if (state.tab === 'timetable') { renderTimetableModule(box, false, null, tc.id); return; }
    if (state.tab === 'attendance') { renderAttendanceModule(box, 'teacher'); return; }
    if (state.tab === 'grades') { renderGradesModule(box, 'teacher'); return; }
    if (state.tab === 'homework') {
      const myHw = state.homework.filter(h => tc.classIds.includes(h.classId));
      box.innerHTML = `
        <div class="md-panel">
          <h3 style="margin-bottom:12px">📚 ${t('Créer un devoir (avec date limite & notation)', 'Create Graded Homework')}</h3>
          <form id="hw-form" class="md-form-grid">
            <div class="md-field"><label>${t('Classe', 'Class')}</label><select id="hw-cls">${myClasses.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
            <div class="md-field"><label>${t('Matière', 'Subject')}</label><select id="hw-sub">${state.subjects.filter(s => tc.subjectIds.includes(s.id)).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>
            <div class="md-field"><label>${t('Titre *', 'Title *')}</label><input id="hw-title" required placeholder="Série d’exercices n°4"></div>
            <div class="md-field"><label>${t('Date limite *', 'Deadline *')}</label><input id="hw-due" type="date" value="2026-12-27" required></div>
            <div class="md-field full"><label>${t('Consignes', 'Instructions')}</label><textarea id="hw-desc" rows="2"></textarea></div>
            <div class="md-field full"><button type="submit" class="md-btn primary">+ ${t('Publier le devoir', 'Publish Homework')}</button></div>
          </form>
        </div>
        <div class="md-panel">
          <h3 style="margin-bottom:12px">${t('Devoirs & Remises des élèves', 'Homework & Student Submissions')}</h3>
          ${myHw.map(h => `
            <div style="padding:12px 0;border-bottom:1px solid var(--line)">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">
                <strong>${esc(h.title)}</strong>
                <span class="md-pill amber">${t('Échéance', 'Due')}: ${esc(h.deadline)} · ${esc(getClass(h.classId)?.name || '')}</span>
              </div>
              <p style="font-size:13px;color:var(--sub);margin:4px 0">${esc(h.description)}</p>
              <div style="font-size:12.5px;color:var(--teal);font-weight:600">${h.submissions.length} ${t('remise(s) élève', 'student submission(s)')}</div>
              ${h.submissions.map((sub, si) => `
                <div style="margin-top:6px;padding:8px 10px;background:var(--bg);border-radius:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px">
                  <span><strong>${esc(getStudent(sub.studentId)?.name || '')}</strong> (${esc(sub.date)}): ${esc(sub.text)}</span>
                  <div style="display:flex;gap:6px;align-items:center">
                    <span>${sub.grade !== null && sub.grade !== undefined ? `<strong class="md-pill green">${sub.grade}/20</strong>` : t('Non noté', 'Ungraded')}</span>
                    <button type="button" class="md-btn outline sm" data-gradehw="${h.id}:${si}">${t('Noter /20', 'Grade /20')}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      `;
      box.querySelector('#hw-form').onsubmit = e => {
        e.preventDefault();
        const classId = document.getElementById('hw-cls').value;
        const subjectId = document.getElementById('hw-sub').value;
        const title = document.getElementById('hw-title').value.trim();
        const deadline = document.getElementById('hw-due').value;
        const description = document.getElementById('hw-desc').value.trim();
        state.homework.unshift({ id: 'hw-' + Date.now(), classId, subjectId, teacherId: tc.id, title, description, deadline, submissions: [] });
        pushNotification({ text: `${t('Nouveau devoir', 'New homework')}: ${title} (${t('pour le', 'due')} ${deadline})`, targetClasses: [classId], targetRoles: ['student', 'parent'] });
        saveState(); renderTeacherView(box);
        toast(t('Devoir publié !', 'Homework published!'), 'success');
      };
      box.querySelectorAll('[data-gradehw]').forEach(b => {
        b.onclick = () => {
          const [hid, si] = b.dataset.gradehw.split(':');
          const hw = state.homework.find(x => x.id === hid);
          const sub = hw?.submissions[Number(si)];
          if (!sub) return;
          sub.grade = 17;
          saveState(); renderTeacherView(box);
          toast(t('Devoir noté 17/20 !', 'Submission graded 17/20!'), 'success');
        };
      });
      return;
    }
    if (state.tab === 'materials') {
      const myMats = state.materials.filter(m => tc.classIds.includes(m.classId));
      box.innerHTML = `
        <div class="md-panel">
          <h3 style="margin-bottom:6px">📂 ${t('Supports de cours (Consultation libre — sans remise ni note)', 'Course Materials (Read-only resources — no submission or grading)')}</h3>
          <form id="mat-form" class="md-form-grid" style="margin:12px 0">
            <div class="md-field"><label>${t('Classe', 'Class')}</label><select id="mf-cls">${myClasses.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
            <div class="md-field"><label>${t('Matière', 'Subject')}</label><select id="mf-sub">${state.subjects.filter(s => tc.subjectIds.includes(s.id)).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>
            <div class="md-field full"><label>${t('Titre du support *', 'Material Title *')}</label><input id="mf-title" required placeholder="Cours — Nombres Complexes (PDF)"></div>
            <div class="md-field full"><label>${t('Résumé', 'Summary')}</label><input id="mf-sum" placeholder="Définitions, propriétés et exemples corrigés"></div>
            <div class="md-field full"><button type="submit" class="md-btn teal">+ ${t('Publier le support de cours', 'Publish Course Material')}</button></div>
          </form>
          ${myMats.map(m => `
            <div style="padding:10px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
              <div><strong>${esc(m.title)}</strong><div style="font-size:12.5px;color:var(--sub)">${esc(m.summary)}</div></div>
              <span class="md-pill blue">${esc(getClass(m.classId)?.name || '')} · ${esc(m.date)}</span>
            </div>
          `).join('')}
        </div>
      `;
      box.querySelector('#mat-form').onsubmit = e => {
        e.preventDefault();
        state.materials.unshift({
          id: 'mat-' + Date.now(), classId: document.getElementById('mf-cls').value,
          subjectId: document.getElementById('mf-sub').value, teacherId: tc.id,
          title: document.getElementById('mf-title').value.trim(),
          summary: document.getElementById('mf-sum').value.trim(),
          date: new Date().toISOString().slice(0, 10)
        });
        saveState(); renderTeacherView(box);
        toast(t('Support de cours publié (aucune remise requise).', 'Course material published (no submission required).'), 'success');
      };
      return;
    }
    if (state.tab === 'communication') { renderCommunicationModule(box, 'teacher'); return; }
    if (state.tab === 'messages') { renderMessagesPanel(box, 'teacher'); }
  }

  // =========================================================================
  // ROLE 3: STUDENT PORTAL (Scoped to Yasmine El Amrani)
  // =========================================================================
  function renderStudentView(box) {
    const st = getStudent(state.activeStudentId);
    const cls = getClass(st.classId);
    const sum = calcStudentSummary(st.id);
    const myHw = state.homework.filter(h => h.classId === st.classId);
    const myMats = state.materials.filter(m => m.classId === st.classId);
    const myExams = state.exams.filter(ex => ex.classId === st.classId);
    const myAtt = state.attendance.filter(a => a.studentId === st.id);
    const myAnns = state.announcements.filter(a => a.targetClasses.includes('ALL') || a.targetClasses.includes(st.classId));

    if (state.tab === 'dashboard') {
      box.innerHTML = `
        <div class="md-kpi-grid">
          <div class="md-kpi"><div><small>${t('Ma moyenne générale', 'General Average')}</small><strong style="color:var(--teal)">${sum.generalAvg ? sum.generalAvg.toFixed(2) + ' / 20' : '—'}</strong></div><span class="md-kpi-ico">🏆</span></div>
          <div class="md-kpi"><div><small>${t('Ma classe', 'My Class')}</small><strong>${esc(cls?.name || '')}</strong></div><span class="md-kpi-ico">🏫</span></div>
          <div class="md-kpi"><div><small>${t('Absences', 'Absences')}</small><strong>${sum.absencesCount}</strong></div><span class="md-kpi-ico">✅</span></div>
          <div class="md-kpi"><div><small>${t('Examens à venir', 'Upcoming Exams')}</small><strong>${myExams.length}</strong></div><span class="md-kpi-ico">📅</span></div>
        </div>
        <div class="md-grid-2">
          <div class="md-panel">
            <div class="md-panel-head"><h3>🆔 ${t('Accès rapide — Ma carte scolaire', 'Quick Access — Digital Card')}</h3><button type="button" class="md-btn primary sm" id="st-go-card">${t('Ouvrir ma carte', 'Open Card')} →</button></div>
            <p style="color:var(--sub);font-size:13.5px">${t('Consultez votre carte numérique portefeuille, le mode plein écran et le QR code de vérification.', 'Access your modern digital wallet student pass, full-screen display, and verification QR code.')}</p>
          </div>
          <div class="md-panel">
            <div class="md-panel-head"><h3>📢 ${t('Annonces de ma classe', 'Class Announcements')}</h3></div>
            ${myAnns.slice(0, 3).map(a => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><strong>${esc(a.title)}</strong><div style="font-size:12.5px;color:var(--sub)">${esc(a.body)}</div></div>`).join('')}
          </div>
        </div>
      `;
      box.querySelector('#st-go-card').onclick = () => { state.tab = 'my-card'; renderShell(); };
      return;
    }

    if (state.tab === 'my-card') {
      const qrImg = qrDataUrl(qrPayload(st, cls));
      const walletHtml = `
        <div class="md-wallet-card">
          <div class="md-wallet-top">
            <div style="display:flex;align-items:center;gap:9px"><span style="width:32px;height:32px;border-radius:9px;background:rgba(255,255,255,.15);display:grid;place-items:center;font-weight:700">M</span><strong>MADRASTI PASS</strong></div>
            <span class="md-wallet-active">● ${t('Actif', 'Active')}</span>
          </div>
          <div class="md-wallet-student">
            <div class="md-wallet-avatar" style="background:${st.avatarColor}">${initials(st.name)}</div>
            <div>
              <h3 style="font-family:var(--font-display);font-size:20px">${esc(st.name)}</h3>
              <div style="font-size:12.5px;color:#A5F3FC">${esc(state.school.name)}</div>
            </div>
          </div>
          <div class="md-wallet-grid">
            <div><small>${t('Matricule', 'Reg No.')}</small><strong>${esc(st.regNo)}</strong></div>
            <div><small>${t('Classe', 'Class')}</small><strong>${esc(cls?.name || '')}</strong></div>
            <div><small>${t('Année scolaire', 'Academic Year')}</small><strong>${esc(st.year)}</strong></div>
            <div><small>${t('Niveau', 'Level')}</small><strong>2ème Bac SM</strong></div>
          </div>
          <div class="md-wallet-qr-box">
            ${qrImg ? `<img src="${qrImg}" alt="Digital Student QR">` : ''}
            <div>
              <strong style="display:block;font-size:13px">${t('Identifiant Numérique Démo', 'Demo Digital Pass')}</strong>
              <small style="font-size:11.5px;color:#475569">${esc(st.regNo)} · ${t('Valable', 'Valid')} ${esc(st.year)}</small>
            </div>
          </div>
        </div>
      `;
      box.innerHTML = `
        <div class="md-panel">
          <div class="md-panel-head">
            <div>
              <h3>🆔 ${t('Ma carte scolaire numérique', 'My Digital Student Card')}</h3>
              <p style="font-size:13px;color:var(--sub)">${t('Design portefeuille numérique distinct de la carte imprimée — présentez-la en plein écran ou téléchargez-la.', 'Modern digital wallet pass distinct from the printed card — view full-screen, verify QR, or download.')}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="md-btn primary sm" id="wal-fs">⛶ ${t('Mode plein écran', 'Full-Screen Mode')}</button>
              <button type="button" class="md-btn outline sm" id="wal-ver">🔍 ${t('Vérifier QR', 'Verify QR')}</button>
              <button type="button" class="md-btn teal sm" id="wal-dl">📄 ${t('Télécharger PDF', 'Download PDF')}</button>
            </div>
          </div>
          <div style="display:grid;place-items:center;padding:12px 0">${walletHtml}</div>
        </div>
      `;
      box.querySelector('#wal-fs').onclick = () => {
        const fs = document.getElementById('md-fullscreen-card');
        fs.hidden = false;
        fs.innerHTML = `<div style="display:grid;gap:14px;justify-items:center">${walletHtml}<button type="button" class="md-btn outline" id="close-fs">× ${t('Fermer le plein écran', 'Close Full-Screen')}</button></div>`;
        fs.querySelector('#close-fs').onclick = () => { fs.hidden = true; };
      };
      box.querySelector('#wal-ver').onclick = () => openCardVerificationModal(st.regNo);
      box.querySelector('#wal-dl').onclick = () => downloadStudentCardsPdf([st], state, lang);
      return;
    }

    if (state.tab === 'timetable') { renderTimetableModule(box, false, st.classId, null); return; }
    if (state.tab === 'grades') { renderStudentGradesView(box, st); return; }
    if (state.tab === 'attendance') {
      box.innerHTML = `
        <div class="md-panel">
          <h3 style="margin-bottom:12px">✅ ${t('Mon historique de présences & absences', 'My Attendance History')}</h3>
          <table class="md-table" style="min-width:420px">
            <thead><tr><th>Date</th><th>${t('Statut', 'Status')}</th><th>${t('Détail', 'Note')}</th></tr></thead>
            <tbody>${myAtt.slice().reverse().map(a => { const [l, c] = attLabel(a.status); return `<tr><td>${esc(a.date)}</td><td><span class="md-pill ${c}">${l}</span></td><td>${esc(a.note || '—')}</td></tr>`; }).join('') || `<tr><td colspan="3">${t('Aucune absence enregistrée.', 'No absences.')}</td></tr>`}</tbody>
          </table>
        </div>
      `;
      return;
    }
    if (state.tab === 'homework') {
      box.innerHTML = `
        <div class="md-panel">
          <h3 style="margin-bottom:12px">📚 ${t('Mes devoirs à rendre', 'My Homework Assignments')}</h3>
          ${myHw.map(h => {
            const sub = h.submissions.find(x => x.studentId === st.id);
            return `
              <div style="padding:14px 0;border-bottom:1px solid var(--line)">
                <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">
                  <strong>${esc(h.title)} (${esc(getSubject(h.subjectId)?.name || '')})</strong>
                  <span class="md-pill ${sub ? 'green' : 'amber'}">${sub ? t('Remis ✓', 'Submitted ✓') : t('Échéance', 'Due') + ': ' + esc(h.deadline)}</span>
                </div>
                <p style="font-size:13px;color:var(--sub);margin:6px 0">${esc(h.description)}</p>
                ${sub ? `<div style="font-size:12.5px;color:var(--green)">${t('Remis le', 'Submitted')} ${esc(sub.date)} — ${sub.grade ? `<strong>Note : ${sub.grade}/20</strong>` : t('En attente de correction', 'Awaiting teacher grade')}</div>` : `
                  <form class="st-sub-form" data-hwid="${h.id}" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
                    <input required placeholder="${t('Saisir votre réponse ou lien de fichier simulé…', 'Enter your simulated submission note…')}" style="flex:1;min-width:200px;padding:8px 11px;border:1px solid var(--line);border-radius:8px;background:var(--bg)">
                    <button type="submit" class="md-btn primary sm">${t('Simuler la remise', 'Submit Homework')}</button>
                  </form>
                `}
              </div>
            `;
          }).join('')}
        </div>
      `;
      box.querySelectorAll('.st-sub-form').forEach(f => {
        f.onsubmit = e => {
          e.preventDefault();
          const hw = state.homework.find(x => x.id === f.dataset.hwid);
          if (!hw) return;
          hw.submissions.push({ studentId: st.id, date: new Date().toISOString().slice(0, 10), text: f.querySelector('input').value.trim(), grade: null });
          saveState(); renderStudentView(box);
          toast(t('Devoir remis avec succès (visible côté enseignant) !', 'Homework submitted (now visible to teacher)!'), 'success');
        };
      });
      return;
    }
    if (state.tab === 'materials') {
      box.innerHTML = `
        <div class="md-panel">
          <h3 style="margin-bottom:12px">📂 ${t('Supports de cours de ma classe', 'Class Course Materials')}</h3>
          ${myMats.map(m => `
            <div style="padding:12px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
              <div><strong>${esc(m.title)}</strong><div style="font-size:12.5px;color:var(--sub)">${esc(getSubject(m.subjectId)?.name || '')} · ${esc(m.summary)}</div></div>
              <span class="md-pill teal">${esc(m.date)}</span>
            </div>
          `).join('')}
        </div>
      `;
      return;
    }
    if (state.tab === 'exams') {
      box.innerHTML = `
        <div class="md-grid-2">
          <div class="md-panel">
            <h3 style="margin-bottom:10px">📅 ${t('Calendrier des examens', 'Examination Calendar')}</h3>
            ${myExams.map(ex => `<div style="padding:10px 0;border-bottom:1px solid var(--line)"><strong>${esc(ex.title)}</strong><div style="font-size:12.5px;color:var(--sub)">${esc(ex.date)} · ${esc(ex.room)}</div></div>`).join('')}
          </div>
          <div class="md-panel">
            <h3 style="margin-bottom:10px">📢 ${t('Annonces', 'Announcements')}</h3>
            ${myAnns.map(a => `<div style="padding:10px 0;border-bottom:1px solid var(--line)"><strong>${esc(a.title)}</strong><p style="font-size:13px;color:var(--sub)">${esc(a.body)}</p></div>`).join('')}
          </div>
        </div>
      `;
      return;
    }
    if (state.tab === 'profile') {
      box.innerHTML = `
        <div class="md-panel">
          <h3 style="margin-bottom:12px">👤 ${t('Mon profil & Documents scolaires', 'My Profile & School Documents')}</h3>
          <p><strong>${esc(st.name)}</strong> · ${esc(st.regNo)} · ${esc(cls?.name || '')} (${esc(cls?.level || '')})</p>
          <p style="color:var(--sub);margin:6px 0 16px">${t('Date de naissance', 'DOB')}: ${esc(st.dob)} · ${t('Responsable', 'Parent')}: ${esc(getParent(st.parentId)?.name || '')}</p>
          ${st.documents.map(d => `<div style="padding:10px;border:1px solid var(--line);border-radius:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center"><span>📄 <strong>${esc(d.title)}</strong> (${esc(d.date)})</span><span class="md-pill blue">${esc(d.type)}</span></div>`).join('')}
        </div>
      `;
    }
  }

  function renderStudentGradesView(box, st) {
    const sum = calcStudentSummary(st.id);
    const allGrades = state.grades.filter(g => g.studentId === st.id);
    box.innerHTML = `
      <div class="md-panel">
        <div class="md-panel-head">
          <div>
            <h3>📝 ${t('Relevé de notes (/20)', 'Grades & Averages (/20)')} — ${esc(st.name)}</h3>
            <span class="md-pill teal" style="margin-top:6px">${t('Moyenne Générale Pondérée', 'Weighted General Avg')}: ${sum.generalAvg ? sum.generalAvg.toFixed(2) + ' / 20' : '—'}</span>
          </div>
          <button type="button" class="md-btn primary sm" id="dl-my-bull">📄 ${t('Télécharger le Bulletin PDF', 'Download Report Card PDF')} ↓</button>
        </div>
        <table class="md-table" style="min-width:460px">
          <thead><tr><th>${t('Matière', 'Subject')}</th><th>Coeff.</th><th>${t('Évaluations', 'Assessments')}</th><th>${t('Moyenne /20', 'Average /20')}</th></tr></thead>
          <tbody>
            ${sum.bySubject.filter(r => r.count > 0).map(r => `
              <tr>
                <td><strong>${esc(r.subject.name)}</strong></td>
                <td>×${r.subject.coeff}</td>
                <td>${r.grades.map(g => `${esc(g.title)}: <strong>${g.score}</strong>`).join(' · ')}</td>
                <td><span class="md-pill ${r.avg >= 14 ? 'green' : 'blue'}">${r.avg.toFixed(2)} / 20</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    box.querySelector('#dl-my-bull').onclick = () => downloadReportCardPdf(st, state, calcStudentSummary, lang);
  }

  // =========================================================================
  // ROLE 4: PARENT PORTAL (Multi-child selector: Yasmine & Adam)
  // =========================================================================
  function renderParentView(box) {
    const kids = state.students.filter(s => s.parentId === state.activeParentId);
    if (!kids.some(k => k.id === state.selectedChildId) && kids.length) state.selectedChildId = kids[0].id;
    const child = getStudent(state.selectedChildId) || kids[0];
    const cls = getClass(child.classId);
    const sum = calcStudentSummary(child.id);

    const switcherHtml = `
      <div class="md-panel" style="padding:14px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <strong style="font-size:13.5px">${t('Enfant suivi', 'Selected Child')}:</strong>
          ${kids.map(k => `
            <button type="button" class="md-btn ${k.id === child.id ? 'primary' : 'outline'} sm" data-pick-kid="${k.id}">
              🎓 ${esc(k.name)} (${esc(getClass(k.classId)?.name || '')})
            </button>
          `).join('')}
        </div>
        <button type="button" class="md-btn teal sm" id="par-dl-bull">📄 ${t('Bulletin PDF', 'Report Card PDF')} ↓</button>
      </div>
    `;

    const holder = document.createElement('div');
    holder.style.display = 'grid';
    holder.style.gap = '18px';
    box.innerHTML = switcherHtml;
    box.appendChild(holder);

    box.querySelectorAll('[data-pick-kid]').forEach(b => {
      b.onclick = () => { state.selectedChildId = b.dataset.pickKid; saveState(); renderParentView(box); };
    });
    box.querySelector('#par-dl-bull').onclick = () => downloadReportCardPdf(child, state, calcStudentSummary, lang);

    if (state.tab === 'dashboard') {
      const att = state.attendance.filter(a => a.studentId === child.id);
      const hw = state.homework.filter(h => h.classId === child.classId);
      holder.innerHTML = `
        <div class="md-kpi-grid">
          <div class="md-kpi"><div><small>${t('Moyenne générale', 'General Average')}</small><strong style="color:var(--teal)">${sum.generalAvg ? sum.generalAvg.toFixed(2) + ' / 20' : '—'}</strong></div><span class="md-kpi-ico">🏆</span></div>
          <div class="md-kpi"><div><small>${t('Classe', 'Class')}</small><strong>${esc(cls?.name || '')}</strong></div><span class="md-kpi-ico">🏫</span></div>
          <div class="md-kpi"><div><small>${t('Absences', 'Absences')}</small><strong style="color:${sum.absencesCount ? 'var(--red)' : 'var(--green)'}">${sum.absencesCount}</strong></div><span class="md-kpi-ico">⚠</span></div>
          <div class="md-kpi"><div><small>${t('Devoirs en cours', 'Active Homework')}</small><strong>${hw.length}</strong></div><span class="md-kpi-ico">📚</span></div>
        </div>
        <div class="md-grid-2">
          <div class="md-panel">
            <h3 style="margin-bottom:10px">✅ ${t('Dernières présences & alertes', 'Recent Attendance & Alerts')}</h3>
            ${att.slice(-4).reverse().map(a => { const [l, c] = attLabel(a.status); return `<div style="padding:8px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between"><span>${esc(a.date)} · ${esc(a.note || '—')}</span><span class="md-pill ${c}">${l}</span></div>`; }).join('') || `<p style="color:var(--sub)">${t('Aucune alerte.', 'No alerts.')}</p>`}
          </div>
          <div class="md-panel">
            <h3 style="margin-bottom:10px">📅 ${t('Prochains examens', 'Upcoming Exams')}</h3>
            ${state.exams.filter(ex => ex.classId === child.classId).map(ex => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><strong>${esc(ex.title)}</strong><div style="font-size:12px;color:var(--sub)">${esc(ex.date)} · ${esc(ex.room)}</div></div>`).join('')}
          </div>
        </div>
      `;
      return;
    }
    if (state.tab === 'grades') { renderStudentGradesView(holder, child); return; }
    if (state.tab === 'attendance') {
      const att = state.attendance.filter(a => a.studentId === child.id);
      holder.innerHTML = `<div class="md-panel"><h3 style="margin-bottom:10px">✅ ${t('Historique complet', 'Attendance History')} — ${esc(child.name)}</h3><table class="md-table" style="min-width:420px"><thead><tr><th>Date</th><th>${t('Statut', 'Status')}</th><th>${t('Motif', 'Note')}</th></tr></thead><tbody>${att.slice().reverse().map(a => { const [l, c] = attLabel(a.status); return `<tr><td>${esc(a.date)}</td><td><span class="md-pill ${c}">${l}</span></td><td>${esc(a.note || '—')}</td></tr>`; }).join('') || `<tr><td colspan="3">—</td></tr>`}</tbody></table></div>`;
      return;
    }
    if (state.tab === 'homework') {
      const hw = state.homework.filter(h => h.classId === child.classId);
      const ttBox = document.createElement('div');
      holder.innerHTML = `<div class="md-panel"><h3 style="margin-bottom:10px">📚 ${t('Suivi des devoirs', 'Homework Monitoring')} — ${esc(child.name)}</h3>${hw.map(h => { const sub = h.submissions.find(x => x.studentId === child.id); return `<div style="padding:10px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><div><strong>${esc(h.title)}</strong><div style="font-size:12.5px;color:var(--sub)">${t('Échéance', 'Due')}: ${esc(h.deadline)}</div></div><span class="md-pill ${sub ? 'green' : 'amber'}">${sub ? t('Remis', 'Submitted') : t('À rendre', 'Pending')}</span></div>`; }).join('')}</div>`;
      holder.appendChild(ttBox);
      renderTimetableModule(ttBox, false, child.classId, null);
      return;
    }
    if (state.tab === 'exams') {
      const anns = state.announcements.filter(a => a.targetClasses.includes('ALL') || a.targetClasses.includes(child.classId));
      holder.innerHTML = `<div class="md-grid-2"><div class="md-panel"><h3>📅 ${t('Calendrier examens', 'Exam Calendar')}</h3>${state.exams.filter(ex => ex.classId === child.classId).map(ex => `<div style="padding:10px 0;border-bottom:1px solid var(--line)"><strong>${esc(ex.title)}</strong><div style="font-size:12.5px;color:var(--sub)">${esc(ex.date)} · ${esc(ex.room)}</div></div>`).join('')}</div><div class="md-panel"><h3>📢 ${t('Annonces de l’école', 'School Announcements')}</h3>${anns.map(a => `<div style="padding:10px 0;border-bottom:1px solid var(--line)"><strong>${esc(a.title)}</strong><p style="font-size:13px;color:var(--sub)">${esc(a.body)}</p></div>`).join('')}</div></div>`;
      return;
    }
    if (state.tab === 'messages') { renderMessagesPanel(holder, 'parent'); }
  }

  // =========================================================================
  // MESSAGING PANEL (Parent <-> Teacher live sync!)
  // =========================================================================
  function renderMessagesPanel(box, role) {
    box.innerHTML = `
      <div class="md-panel">
        <h3 style="margin-bottom:12px">💬 ${t('Messagerie scolaire (Simulation synchronisée)', 'School Messaging (Synced Simulation)')}</h3>
        <form id="msg-form" class="md-form-grid" style="background:var(--bg);padding:14px;border-radius:12px;margin-bottom:16px">
          <div class="md-field"><label>${t('Objet *', 'Subject *')}</label><input id="ms-sub" required placeholder="${t('ex. Suivi trimestriel', 'e.g., Progress update')}"></div>
          <div class="md-field"><label>${t('Destinataire', 'Recipient')}</label><input readonly value="${role === 'parent' ? 'Prof. Karim Benali' : 'M. Hassan El Amrani (Parent)'}"></div>
          <div class="md-field full"><label>${t('Message *', 'Message *')}</label><textarea id="ms-body" rows="2" required></textarea></div>
          <div class="md-field full"><button type="submit" class="md-btn primary sm">${t('Envoyer le message', 'Send Message')}</button></div>
        </form>
        ${state.messages.map(m => `
          <div style="padding:12px;border:1px solid var(--line);border-radius:11px;margin-bottom:8px;background:var(--bg)">
            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--sub)"><strong>${esc(m.fromName)}</strong><span>${esc(m.date)}</span></div>
            <strong style="display:block;margin:3px 0">${esc(m.subject)}</strong>
            <p style="font-size:13.5px">${esc(m.body)}</p>
          </div>
        `).join('')}
      </div>
    `;
    box.querySelector('#msg-form').onsubmit = e => {
      e.preventDefault();
      state.messages.unshift({
        id: 'msg-' + Date.now(),
        date: new Date().toISOString().slice(0, 16).replace('T', ' '),
        fromRole: role,
        fromName: role === 'parent' ? getParent(state.activeParentId).name : getTeacher(state.activeTeacherId).name,
        toRole: role === 'parent' ? 'teacher' : 'parent',
        toId: role === 'parent' ? 't1' : 'p1',
        studentId: 's1',
        subject: document.getElementById('ms-sub').value.trim(),
        body: document.getElementById('ms-body').value.trim()
      });
      saveState(); renderMessagesPanel(box, role);
      toast(t('Message envoyé (visible immédiatement côté destinataire) !', 'Message sent (live in recipient inbox)!'), 'success');
    };
  }

  // =========================================================================
  // BOOT
  // =========================================================================
  function renderApp() {
    document.documentElement.lang = lang;
    applyTheme();
    renderBanner();
    if (!state.role) renderLogin();
    else renderShell();
  }

  const modal = document.getElementById('md-modal');
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.md-modal-close')) modal.close(); });

  renderApp();
})();
