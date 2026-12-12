'use strict';

// MADRASTI — QR Code Generator + Physical 85.6x54mm Recto/Verso Cards PDF + Moroccan Report Card (/20) PDF
window.MadrastiPdfQr = (() => {
  function qrDataUrl(text) {
    try {
      if (typeof window.qrcode === 'function') {
        const qr = window.qrcode(0, 'M');
        qr.addData(String(text));
        qr.make();
        return qr.createDataURL(4, 2);
      }
    } catch {}
    return '';
  }

  function qrPayload(student, cls) {
    return `MADRASTI-DEMO|${student.regNo}|${cls ? cls.name : ''}|${student.year}`;
  }

  function initials(name) {
    return String(name || 'EL')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('');
  }

  // Generate exact ISO/IEC 7810 ID-1 (85.6 mm x 54 mm) Recto/Verso Student Cards PDF (1 or many students!)
  function downloadStudentCardsPdf(students, state, lang = 'fr') {
    const jsPDF = window.jspdf?.jsPDF;
    if (!jsPDF || !students.length) return;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const cardW = 85.6;
    const cardH = 54.0;
    const tr = (fr, en) => (lang === 'en' ? en : fr);

    students.forEach((st, idx) => {
      if (idx > 0 && idx % 4 === 0) doc.addPage();
      const row = idx % 4;
      const y = 16 + row * 66;
      const xFront = 14;
      const xBack = 110;
      const cls = state.classes.find(c => c.id === st.classId);
      const qrImg = qrDataUrl(qrPayload(st, cls));

      // ---- RECTO (FRONT) 85.6 x 54 mm ----
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(180, 198, 222);
      doc.roundedRect(xFront, y, cardW, cardH, 3, 3, 'FD');

      // Top gradient-like band
      doc.setFillColor(10, 37, 64);
      doc.roundedRect(xFront, y, cardW, 13, 3, 3, 'F');
      doc.rect(xFront, y + 8, cardW, 5, 'F');
      doc.setFillColor(13, 148, 136);
      doc.rect(xFront, y + 12.2, cardW, 1.3, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text(state.school.name, xFront + 4, y + 6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(165, 243, 252);
      doc.text(tr("CARTE D'ÉLÈVE · RECTO", 'STUDENT ID CARD · FRONT'), xFront + 4, y + 10.5);
      doc.text(st.year, xFront + cardW - 4, y + 6, { align: 'right' });

      // Avatar box
      doc.setFillColor(29, 78, 216);
      doc.roundedRect(xFront + 4, y + 17, 17, 21, 2, 2, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text(initials(st.name), xFront + 12.5, y + 29.5, { align: 'center' });

      // Student details
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.text(st.name, xFront + 24, y + 21.5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(51, 65, 85);
      doc.text(`N° : ${st.regNo}`, xFront + 24, y + 26.5);
      doc.text(`${tr('Classe', 'Class')} : ${cls ? cls.name : '—'}`, xFront + 24, y + 31);
      const lvl = doc.splitTextToSize(cls ? cls.level : '', 36)[0];
      doc.text(lvl, xFront + 24, y + 35.5);

      // QR Code on front
      if (qrImg) {
        doc.addImage(qrImg, 'GIF', xFront + cardW - 21, y + 17, 17, 17);
      }
      doc.setFontSize(5.5);
      doc.setTextColor(100, 116, 139);
      doc.text('QR DEMO', xFront + cardW - 12.5, y + 37, { align: 'center' });

      // Bottom bar
      doc.setFillColor(241, 245, 249);
      doc.rect(xFront + 0.5, y + 45.5, cardW - 1, 8, 'F');
      doc.setTextColor(15, 61, 117);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.5);
      doc.text('MADRASTI · ' + state.school.city, xFront + 4, y + 50.5);
      doc.text(tr('Statut : Actif', 'Status: Active'), xFront + cardW - 4, y + 50.5, { align: 'right' });

      // ---- VERSO (BACK) 85.6 x 54 mm ----
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(180, 198, 222);
      doc.roundedRect(xBack, y, cardW, cardH, 3, 3, 'FD');

      doc.setTextColor(15, 61, 117);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.text(tr('INFORMATIONS ÉTABLISSEMENT · VERSO', 'SCHOOL INFORMATION · BACK'), xBack + 4, y + 7);
      doc.setDrawColor(203, 213, 225);
      doc.line(xBack + 4, y + 9, xBack + cardW - 4, y + 9);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(51, 65, 85);
      doc.text(state.school.name, xBack + 4, y + 14);
      doc.text(state.school.address, xBack + 4, y + 18.2);
      doc.text(`Tél : ${state.school.phone}  |  ${state.school.email}`, xBack + 4, y + 22.4);

      const retTxt = doc.splitTextToSize(
        tr(
          "Cette carte est strictement personnelle et valable pour l'année scolaire " + st.year + ". En cas de perte, merci de la rapporter à l'administration de l'établissement.",
          'This card is strictly personal and valid for academic year ' + st.year + '. If found, please return it to the school administration.'
        ),
        cardW - 8
      );
      doc.text(retTxt, xBack + 4, y + 28.5);

      // Stamp box + barcode simulation
      doc.setDrawColor(29, 78, 216);
      doc.setLineDashPattern([1, 1], 0);
      doc.roundedRect(xBack + 4, y + 38, 26, 12, 1.5, 1.5, 'S');
      doc.setLineDashPattern([], 0);
      doc.setFontSize(5.5);
      doc.setTextColor(29, 78, 216);
      doc.text(tr('Cachet & Signature', 'Stamp & Signature'), xBack + 17, y + 44.5, { align: 'center' });

      // Mini barcode bars
      doc.setFillColor(15, 23, 42);
      for (let b = 0; b < 26; b++) {
        const bw = (b * 7 + idx) % 3 === 0 ? 1.1 : 0.55;
        doc.rect(xBack + 36 + b * 1.65, y + 39, bw, 8.5, 'F');
      }
      doc.setFontSize(6);
      doc.setTextColor(71, 85, 105);
      doc.text(st.regNo, xBack + 58, y + 51, { align: 'center' });
    });

    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('MADRASTI Gestion Scolaire (Démo Interactive) · Format physique ISO 85.6 × 54 mm', 14, 288);
    const fname = students.length === 1 ? `Carte-Scolaire-${students[0].regNo}.pdf` : `Cartes-Scolaires-Lot-${students.length}.pdf`;
    doc.save(fname);
    window.DemoUtils.toast(tr(`${fname} téléchargé (Format 85,6 × 54 mm).`, `${fname} downloaded (85.6 × 54 mm format).`), 'success');
  }

  // Generate Moroccan Student Report Card (/20 with Subject Coefficients)
  function downloadReportCardPdf(student, state, calcStudentSummary, lang = 'fr') {
    const jsPDF = window.jspdf?.jsPDF;
    if (!jsPDF) return;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const tr = (fr, en) => (lang === 'en' ? en : fr);
    const cls = state.classes.find(c => c.id === student.classId);
    const summary = calcStudentSummary(student.id);

    // Header
    doc.setFillColor(10, 37, 64);
    doc.rect(0, 0, 210, 34, 'F');
    doc.setFillColor(13, 148, 136);
    doc.rect(0, 34, 210, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(17);
    doc.text('MADRASTI · ' + state.school.name, 14, 15);
    doc.setFontSize(10);
    doc.setTextColor(165, 243, 252);
    doc.text(tr('BULLETIN SCOLAIRE — SEMESTRE 1 (DÉMO)', 'ACADEMIC REPORT CARD — TERM 1 (DEMO)'), 14, 24);
    doc.setTextColor(255, 255, 255);
    doc.text(`${tr('Année', 'Year')}: ${student.year}`, 196, 15, { align: 'right' });

    // Student Info
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(10.5);
    doc.setFont('helvetica', 'bold');
    doc.text(`${tr('Élève', 'Student')} : ${student.name}`, 14, 46);
    doc.setFont('helvetica', 'normal');
    doc.text(`${tr('Matricule', 'Reg. No.')} : ${student.regNo}    |    ${tr('Classe', 'Class')} : ${cls ? cls.name : '—'} (${cls ? cls.level : ''})`, 14, 53);

    // Table
    let y = 66;
    doc.setFillColor(232, 241, 250);
    doc.rect(14, y - 6, 182, 9, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(tr('Matière', 'Subject'), 17, y);
    doc.text(tr('Coeff.', 'Coeff.'), 96, y);
    doc.text(tr('Évaluations', 'Assessments'), 116, y);
    doc.text(tr('Moyenne /20', 'Average /20'), 146, y);
    doc.text(tr('Appréciation', 'Remark'), 174, y);
    y += 9;

    doc.setFont('helvetica', 'normal');
    summary.bySubject.forEach(row => {
      doc.text(row.subject.name, 17, y);
      doc.text(String(row.subject.coeff), 99, y);
      doc.text(String(row.count), 124, y);
      doc.setFont('helvetica', 'bold');
      doc.text(row.avg !== null ? `${row.avg.toFixed(2)} / 20` : '—', 146, y);
      doc.setFont('helvetica', 'normal');
      const remark = row.avg === null ? '—' : row.avg >= 16 ? tr('Très Bien', 'Excellent') : row.avg >= 14 ? tr('Bien', 'Good') : row.avg >= 12 ? tr('Assez Bien', 'Fair') : tr('À renforcer', 'Needs Work');
      doc.text(remark, 174, y);
      doc.setDrawColor(220, 229, 240);
      doc.line(14, y + 3, 196, y + 3);
      y += 9;
    });

    y += 8;
    doc.setFillColor(241, 246, 251);
    doc.setDrawColor(29, 78, 216);
    doc.roundedRect(14, y, 182, 22, 3, 3, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 61, 117);
    doc.text(`${tr('MOYENNE GÉNÉRALE', 'GENERAL AVERAGE')} : ${summary.generalAvg !== null ? summary.generalAvg.toFixed(2) + ' / 20' : '—'}`, 20, y + 10);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const mention = summary.generalAvg >= 16 ? tr('Mention : Très Bien — Félicitations', 'Honors: Excellent') : summary.generalAvg >= 14 ? tr('Mention : Bien — Encouragements', 'Honors: Good') : tr('Mention : Assez Bien', 'Standing: Satisfactory');
    doc.text(`${mention}   |   ${tr('Absences enregistrées', 'Recorded Absences')}: ${summary.absencesCount}`, 20, y + 17);

    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text('MADRASTI — Démo Interactive de Gestion Scolaire · Portfolio Adham Taha (Données fictives)', 14, 286);

    const fname = `Bulletin-${student.regNo}.pdf`;
    doc.save(fname);
    window.DemoUtils.toast(tr(`${fname} téléchargé.`, `${fname} downloaded.`), 'success');
  }

  return { qrDataUrl, qrPayload, initials, downloadStudentCardsPdf, downloadReportCardPdf };
})();
