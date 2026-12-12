'use strict';

// MADRASTI — Complete Fictional Moroccan Educational Dataset
// 32 students, 6 teachers, 4 classes, 9 subjects, 5 parents (multi-child), grades (/20), attendance, timetable, homework, courses, exams, announcements, events, messages.
window.MadrastiSeed = (() => {
  const school = {
    name: 'Lycée Pilote Al Massira',
    city: 'Tanger, Maroc',
    address: 'Avenue des Forces Armées Royales, Lot 14, Tanger 90000 (Exemple)',
    phone: '+212 5 39 00 00 00 (Démo)',
    email: 'scolarite@madrasti-demo.local',
    academicYears: ['2025-2026', '2026-2027'],
    currentYear: '2026-2027'
  };

  const classes = [
    { id: 'c1', name: '2BAC-SM-A', level: '2ème Année Bac Sciences Mathématiques', room: 'Salle B-101', year: '2026-2027', headTeacherId: 't1' },
    { id: 'c2', name: '2BAC-PC-B', level: '2ème Année Bac Sciences Physiques', room: 'Salle B-102', year: '2026-2027', headTeacherId: 't2' },
    { id: 'c3', name: '1BAC-SE-A', level: '1ère Année Bac Sciences Expérimentales', room: 'Salle A-201', year: '2026-2027', headTeacherId: 't3' },
    { id: 'c4', name: 'TC-S-A', level: 'Tronc Commun Scientifique', room: 'Salle A-104', year: '2026-2027', headTeacherId: 't4' }
  ];

  const subjects = [
    { id: 'sub1', name: 'Mathématiques', code: 'MATH', coeff: 7 },
    { id: 'sub2', name: 'Physique-Chimie', code: 'PC', coeff: 7 },
    { id: 'sub3', name: 'SVT', code: 'SVT', coeff: 3 },
    { id: 'sub4', name: 'Français', code: 'FR', coeff: 4 },
    { id: 'sub5', name: 'Anglais', code: 'EN', coeff: 2 },
    { id: 'sub6', name: 'Informatique', code: 'INFO', coeff: 2 },
    { id: 'sub7', name: 'Arabe', code: 'AR', coeff: 2 },
    { id: 'sub8', name: 'Philosophie', code: 'PHILO', coeff: 2 },
    { id: 'sub9', name: 'Éducation Islamique', code: 'EI', coeff: 2 }
  ];

  const teachers = [
    { id: 't1', name: 'Prof. Karim Benali', specialty: 'Mathématiques & Algorithmique', subjectIds: ['sub1', 'sub6'], classIds: ['c1', 'c2', 'c4'], email: 'k.benali@madrasti-demo.local', phone: '0600-110001' },
    { id: 't2', name: 'Prof. Nadia Chraibi', specialty: 'Physique-Chimie', subjectIds: ['sub2'], classIds: ['c1', 'c2', 'c3'], email: 'n.chraibi@madrasti-demo.local', phone: '0600-110002' },
    { id: 't3', name: 'Prof. Rachid Alami', specialty: 'Sciences de la Vie et de la Terre', subjectIds: ['sub3'], classIds: ['c2', 'c3', 'c4'], email: 'r.alami@madrasti-demo.local', phone: '0600-110003' },
    { id: 't4', name: 'Prof. Sanae Berrada', specialty: 'Langue Française & Littérature', subjectIds: ['sub4'], classIds: ['c1', 'c2', 'c3', 'c4'], email: 's.berrada@madrasti-demo.local', phone: '0600-110004' },
    { id: 't5', name: 'Prof. Tariq Mansouri', specialty: 'English Language Studies', subjectIds: ['sub5'], classIds: ['c1', 'c2', 'c3', 'c4'], email: 't.mansouri@madrasti-demo.local', phone: '0600-110005' },
    { id: 't6', name: 'Prof. Fatima Zahra Tazi', specialty: 'Arabe, Philosophie & Éd. Islamique', subjectIds: ['sub7', 'sub8', 'sub9'], classIds: ['c1', 'c2', 'c3', 'c4'], email: 'fz.tazi@madrasti-demo.local', phone: '0600-110006' }
  ];

  const parents = [
    { id: 'p1', name: 'M. Hassan El Amrani', relation: 'Père', phone: '0600-220001', email: 'h.elamrani@madrasti-demo.local' },
    { id: 'p2', name: 'Mme Latifa Benjelloun', relation: 'Mère', phone: '0600-220002', email: 'l.benjelloun@madrasti-demo.local' },
    { id: 'p3', name: 'M. Driss El Idrissi', relation: 'Père', phone: '0600-220003', email: 'd.elidrissi@madrasti-demo.local' },
    { id: 'p4', name: 'Mme Samira Fassi', relation: 'Mère', phone: '0600-220004', email: 's.fassi@madrasti-demo.local' },
    { id: 'p5', name: 'M. Mehdi Ouazzani', relation: 'Père', phone: '0600-220005', email: 'm.ouazzani@madrasti-demo.local' }
  ];

  const avatarColors = ['#1D4ED8', '#0D9488', '#4F46E5', '#0284C7', '#7C3AED', '#0F766E', '#2563EB', '#0369A1'];
  const rawStudents = [
    // Class c1 (2BAC-SM-A) - 8 students (Yasmine is demo Student & child 1 of demo Parent p1)
    ['Yasmine El Amrani', 'c1', 'p1', '2009-03-14'],
    ['Omar Benjelloun', 'c1', 'p2', '2009-07-22'],
    ['Salma El Idrissi', 'c1', 'p3', '2009-01-09'],
    ['Ayoub Fassi', 'c1', 'p4', '2009-11-03'],
    ['Ines Ouazzani', 'c1', 'p5', '2009-05-19'],
    ['Hamza Kettani', 'c1', 'p2', '2009-09-28'],
    ['Meryem Alaoui', 'c1', 'p3', '2009-04-12'],
    ['Bilal Chergui', 'c1', 'p4', '2009-08-05'],
    // Class c2 (2BAC-PC-B) - 8 students
    ['Rania Tazi', 'c2', 'p2', '2009-02-17'],
    ['Youssef Filali', 'c2', 'p3', '2009-06-30'],
    ['Kenza Lahlou', 'c2', 'p4', '2009-10-11'],
    ['Anas Belkacem', 'c2', 'p5', '2009-03-25'],
    ['Hiba Bennis', 'c2', 'p2', '2009-12-02'],
    ['Ziad Senhaji', 'c2', 'p3', '2009-07-08'],
    ['Nour El Houda Amine', 'c2', 'p4', '2009-05-21'],
    ['Mehdi Touil', 'c2', 'p5', '2009-01-29'],
    // Class c3 (1BAC-SE-A) - 8 students
    ['Lina Bouzidi', 'c3', 'p2', '2010-04-06'],
    ['Saad El Khayat', 'c3', 'p3', '2010-09-15'],
    ['Malak Zniber', 'c3', 'p4', '2010-06-18'],
    ['Taha Naciri', 'c3', 'p5', '2010-11-27'],
    ['Aya Rhazi', 'c3', 'p2', '2010-02-08'],
    ['Ilyas Haddad', 'c3', 'p3', '2010-08-19'],
    ['Chaimae Skalli', 'c3', 'p4', '2010-03-03'],
    ['Rayane Sabir', 'c3', 'p5', '2010-10-14'],
    // Class c4 (TC-S-A) - 8 students (Adam is child 2 of demo Parent p1!)
    ['Adam El Amrani', 'c4', 'p1', '2011-06-11'],
    ['Sofia Benkirane', 'c4', 'p2', '2011-01-24'],
    ['Walid Mernissi', 'c4', 'p3', '2011-07-16'],
    ['Dounia Cherkaoui', 'c4', 'p4', '2011-09-09'],
    ['Amine Zaki', 'c4', 'p5', '2011-05-02'],
    ['Ghita Berrada', 'c4', 'p2', '2011-03-27'],
    ['Nabil Hajji', 'c4', 'p3', '2011-12-13'],
    ['Marwa Sebti', 'c4', 'p4', '2011-04-20']
  ];

  const students = rawStudents.map(([name, classId, parentId, dob], idx) => ({
    id: `s${idx + 1}`,
    regNo: `MAD-2026-${String(idx + 1).padStart(3, '0')}`,
    name,
    classId,
    parentId,
    dob,
    year: '2026-2027',
    status: 'Actif',
    avatarColor: avatarColors[idx % avatarColors.length],
    documents: [
      { title: 'Attestation de scolarité 2026-2027', date: '2026-09-12', type: 'PDF' },
      { title: 'Règlement intérieur signé', date: '2026-09-10', type: 'PDF' }
    ]
  }));

  // Deterministic realistic Moroccan grades (/20)
  const grades = [];
  let gSeq = 1;
  students.forEach((st, sIdx) => {
    const base = 11.5 + ((sIdx * 7) % 7); // between 11.5 and 17.5
    const coreSubs = ['sub1', 'sub2', 'sub3', 'sub4', 'sub5', 'sub6'];
    coreSubs.forEach((subId, subIdx) => {
      const score1 = Math.min(19.5, Math.max(7.5, +(base + ((sIdx + subIdx * 3) % 5) - 2).toFixed(2)));
      const score2 = Math.min(19.75, Math.max(8, +(score1 + (((sIdx + subIdx) % 3) - 1) * 0.75).toFixed(2)));
      grades.push({
        id: `g${gSeq++}`,
        studentId: st.id,
        classId: st.classId,
        subjectId: subId,
        teacherId: teachers.find(tc => tc.subjectIds.includes(subId))?.id || 't1',
        type: 'Contrôle continu',
        title: 'CC 1 — Semestre 1',
        score: score1,
        max: 20,
        date: '2026-10-22'
      });
      if (subIdx < 3) {
        grades.push({
          id: `g${gSeq++}`,
          studentId: st.id,
          classId: st.classId,
          subjectId: subId,
          teacherId: teachers.find(tc => tc.subjectIds.includes(subId))?.id || 't1',
          type: 'Examen',
          title: 'Devoir Surveillé 2',
          score: score2,
          max: 20,
          date: '2026-11-28'
        });
      }
    });
  });

  // Attendance records
  const attendance = [
    { id: 'att1', studentId: 's1', classId: 'c1', date: '2026-12-09', status: 'present', note: '' },
    { id: 'att2', studentId: 's1', classId: 'c1', date: '2026-12-10', status: 'late', note: 'Retard de 10 min (transport)' },
    { id: 'att3', studentId: 's2', classId: 'c1', date: '2026-12-11', status: 'absent_unjustified', note: 'Séance Mathématiques 08h30' },
    { id: 'att4', studentId: 's3', classId: 'c1', date: '2026-12-11', status: 'absent_justified', note: 'Certificat médical reçu' },
    { id: 'att5', studentId: 's9', classId: 'c2', date: '2026-12-12', status: 'absent_unjustified', note: 'Absence matinée' },
    { id: 'att6', studentId: 's17', classId: 'c3', date: '2026-12-12', status: 'late', note: 'Retard 15 min' },
    { id: 'att7', studentId: 's25', classId: 'c4', date: '2026-12-10', status: 'absent_justified', note: 'Rendez-vous médical justifié' },
    { id: 'att8', studentId: 's25', classId: 'c4', date: '2026-12-12', status: 'present', note: '' }
  ];

  // Timetable (Lundi – Vendredi)
  const timetable = [
    { id: 'tt1', day: 'Lundi', start: '08:30', end: '10:30', classId: 'c1', subjectId: 'sub1', teacherId: 't1', room: 'Salle B-101' },
    { id: 'tt2', day: 'Lundi', start: '10:45', end: '12:45', classId: 'c1', subjectId: 'sub2', teacherId: 't2', room: 'Labo Physique 1' },
    { id: 'tt3', day: 'Lundi', start: '14:30', end: '16:30', classId: 'c4', subjectId: 'sub1', teacherId: 't1', room: 'Salle A-104' },
    { id: 'tt4', day: 'Mardi', start: '08:30', end: '10:30', classId: 'c1', subjectId: 'sub4', teacherId: 't4', room: 'Salle B-101' },
    { id: 'tt5', day: 'Mardi', start: '10:45', end: '12:45', classId: 'c2', subjectId: 'sub1', teacherId: 't1', room: 'Salle B-102' },
    { id: 'tt6', day: 'Mardi', start: '14:30', end: '16:30', classId: 'c1', subjectId: 'sub6', teacherId: 't1', room: 'Salle Info 2' },
    { id: 'tt7', day: 'Mercredi', start: '08:30', end: '10:30', classId: 'c1', subjectId: 'sub5', teacherId: 't5', room: 'Salle B-101' },
    { id: 'tt8', day: 'Mercredi', start: '10:45', end: '12:45', classId: 'c3', subjectId: 'sub3', teacherId: 't3', room: 'Labo SVT' },
    { id: 'tt9', day: 'Jeudi', start: '08:30', end: '10:30', classId: 'c1', subjectId: 'sub1', teacherId: 't1', room: 'Salle B-101' },
    { id: 'tt10', day: 'Jeudi', start: '10:45', end: '12:45', classId: 'c4', subjectId: 'sub6', teacherId: 't1', room: 'Salle Info 1' },
    { id: 'tt11', day: 'Vendredi', start: '08:30', end: '10:30', classId: 'c1', subjectId: 'sub8', teacherId: 't6', room: 'Salle B-101' },
    { id: 'tt12', day: 'Vendredi', start: '14:30', end: '16:30', classId: 'c2', subjectId: 'sub2', teacherId: 't2', room: 'Labo Physique 1' }
  ];

  // Homework (requires deadline, submission & grading)
  const homework = [
    {
      id: 'hw1', classId: 'c1', subjectId: 'sub1', teacherId: 't1',
      title: 'Série d’exercices — Limites et Continuité',
      description: 'Résoudre les exercices 1 à 5 de la fiche TD n°3 et rédiger la démonstration complète.',
      deadline: '2026-12-18',
      submissions: [
        { studentId: 's2', date: '2026-12-11', text: 'Exercices rédigés et vérifiés.', grade: 16.5 }
      ]
    },
    {
      id: 'hw2', classId: 'c1', subjectId: 'sub6', teacherId: 't1',
      title: 'TP Python — Tri et recherche dichotomique',
      description: 'Implémenter la recherche dichotomique sur une liste triée et commenter la complexité.',
      deadline: '2026-12-20',
      submissions: []
    },
    {
      id: 'hw3', classId: 'c4', subjectId: 'sub1', teacherId: 't1',
      title: 'Devoir maison — Arithmétique dans N',
      description: 'Exercices de divisibilité, PGCD et nombres premiers (page 42).',
      deadline: '2026-12-19',
      submissions: []
    }
  ];

  // Course Materials (NO submission or grading required!)
  const materials = [
    { id: 'mat1', classId: 'c1', subjectId: 'sub1', teacherId: 't1', title: 'Cours Complet — Étude de Fonctions (PDF)', date: '2026-12-05', summary: 'Théorèmes, graphiques d’asymptotes et exemples corrigés pour la 2BAC SM.' },
    { id: 'mat2', classId: 'c1', subjectId: 'sub6', teacherId: 't1', title: 'Support de Cours — Structures de Données en Python', date: '2026-12-08', summary: 'Listes, dictionnaires, récursivité et bonnes pratiques de rédaction.' },
    { id: 'mat3', classId: 'c4', subjectId: 'sub1', teacherId: 't1', title: 'Fiche Résumé — Calcul Vectoriel dans le Plan', date: '2026-12-07', summary: 'Définitions clés et propriétés géométriques.' },
    { id: 'mat4', classId: 'c1', subjectId: 'sub2', teacherId: 't2', title: 'Cours — Ondes Mécaniques Progressives', date: '2026-12-04', summary: 'Formules de célérité, retard temporel et schémas de propagation.' }
  ];

  const exams = [
    { id: 'ex1', classId: 'c1', subjectId: 'sub1', teacherId: 't1', title: 'Contrôle Surveillé n°3 — Analyse', date: '2026-12-22', time: '08:30 – 10:30', room: 'Salle B-101' },
    { id: 'ex2', classId: 'c1', subjectId: 'sub2', teacherId: 't2', title: 'Examen Blanc — Mécanique & Ondes', date: '2026-12-24', time: '10:45 – 12:45', room: 'Amphi A' },
    { id: 'ex3', classId: 'c2', subjectId: 'sub1', teacherId: 't1', title: 'Contrôle n°3 — Suites Numériques', date: '2026-12-23', time: '08:30 – 10:30', room: 'Salle B-102' },
    { id: 'ex4', classId: 'c4', subjectId: 'sub1', teacherId: 't1', title: 'Évaluation — Calcul Vectoriel', date: '2026-12-21', time: '14:30 – 16:00', room: 'Salle A-104' }
  ];

  const announcements = [
    {
      id: 'an1', date: '2026-12-11', author: 'Administration',
      title: 'Remise des bulletins du 1er semestre',
      body: 'La réunion parents-professeurs et la consultation des bulletins du premier semestre auront lieu samedi 26 décembre de 09h00 à 12h30.',
      targetClasses: ['ALL']
    },
    {
      id: 'an2', date: '2026-12-10', author: 'Prof. Karim Benali',
      title: 'Séance de révision Mathématiques (2BAC-SM-A)',
      body: 'Une séance d’exercices de préparation au contrôle n°3 est organisée jeudi à 16h30 en salle B-101.',
      targetClasses: ['c1']
    }
  ];

  const events = [
    { id: 'ev1', date: '2026-12-19', title: 'Journée Portes Ouvertes Orientation Supérieure', location: 'Cour centrale & Amphi A' },
    { id: 'ev2', date: '2026-12-26', title: 'Rencontre Parents – Enseignants (Semestre 1)', location: 'Bâtiment B' },
    { id: 'ev3', date: '2027-01-12', title: 'Olympiades Régionales de Mathématiques', location: 'Salle Conférences' }
  ];

  const messages = [
    { id: 'msg1', date: '2026-12-10 15:20', fromRole: 'parent', fromName: 'M. Hassan El Amrani', toRole: 'teacher', toId: 't1', studentId: 's1', subject: 'Suivi Mathématiques Yasmine', body: 'Bonjour Professeur, pourriez-vous me confirmer les chapitres à réviser pour le prochain contrôle ?' },
    { id: 'msg2', date: '2026-12-10 17:05', fromRole: 'teacher', fromName: 'Prof. Karim Benali', toRole: 'parent', toId: 'p1', studentId: 's1', subject: 'Re: Suivi Mathématiques Yasmine', body: 'Bonjour Monsieur, Yasmine fait un excellent travail. Le contrôle portera sur les limites, la continuité et les suites.' }
  ];

  const notifications = [
    { id: 'n1', date: '2026-12-11', targetClasses: ['ALL'], targetRoles: ['admin', 'teacher', 'student', 'parent'], text: 'Annonce : Remise des bulletins du 1er semestre prévue le 26 décembre.' },
    { id: 'n2', date: '2026-12-10', targetClasses: ['c1'], targetRoles: ['student', 'parent'], studentId: 's1', text: 'Retard enregistré pour Yasmine El Amrani le 10/12 (10 min).' }
  ];

  return {
    createInitialState: () => ({
      role: null, // null (login screen) | 'admin' | 'teacher' | 'student' | 'parent'
      activeTeacherId: 't1',
      activeStudentId: 's1',
      activeParentId: 'p1',
      selectedChildId: 's1', // For Parent role switching between Yasmine (s1) and Adam (s25)
      theme: 'light',
      tab: 'dashboard',
      school: JSON.parse(JSON.stringify(school)),
      classes: JSON.parse(JSON.stringify(classes)),
      subjects: JSON.parse(JSON.stringify(subjects)),
      teachers: JSON.parse(JSON.stringify(teachers)),
      parents: JSON.parse(JSON.stringify(parents)),
      students: JSON.parse(JSON.stringify(students)),
      grades: JSON.parse(JSON.stringify(grades)),
      attendance: JSON.parse(JSON.stringify(attendance)),
      timetable: JSON.parse(JSON.stringify(timetable)),
      homework: JSON.parse(JSON.stringify(homework)),
      materials: JSON.parse(JSON.stringify(materials)),
      exams: JSON.parse(JSON.stringify(exams)),
      announcements: JSON.parse(JSON.stringify(announcements)),
      events: JSON.parse(JSON.stringify(events)),
      messages: JSON.parse(JSON.stringify(messages)),
      notifications: JSON.parse(JSON.stringify(notifications))
    })
  };
})();
