import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import type { Student } from '@/data/mockData';
import { getSubjectsForSemester } from '@/data/mockData';

export function exportStudentPDF(student: Student) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Student Performance Report', 14, 20);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 28);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Student Information', 14, 40);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const info = [
    ['Name', student.name],
    ['Roll No', student.rollNo],
    ['Department', student.department],
    ['Year', `Year ${student.year}`],
    ['Email', student.email],
    ['Contact', student.contact],
    ['Attendance', `${student.attendance}%`],
    ['CGPA', student.cgpa.toFixed(2)],
    ['Projects', String(student.projects)],
    ['Competitions', String(student.competitions)],
  ];

  autoTable(doc, {
    startY: 44,
    body: info,
    theme: 'grid',
    styles: { fontSize: 9 },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 40 } },
  });

  // Semester-wise SGPA
  const sgpaData = student.sgpa.map((gpa, idx) => [`Semester ${idx + 1}`, gpa.toFixed(2)]);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  const y1 = (doc as any).lastAutoTable?.finalY + 10 || 120;
  doc.text('Semester-wise SGPA', 14, y1);

  autoTable(doc, {
    startY: y1 + 4,
    head: [['Semester', 'SGPA']],
    body: sgpaData,
    theme: 'striped',
    styles: { fontSize: 9 },
  });

  // Subject-wise grades per semester
  for (let sem = 1; sem <= student.year * 2; sem++) {
    const grades = student.semesterGrades?.[sem];
    if (!grades || grades.length === 0) continue;

    const yPos = (doc as any).lastAutoTable?.finalY + 10 || 200;
    if (yPos > 260) doc.addPage();

    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    const startY = yPos > 260 ? 20 : yPos;
    doc.text(`Semester ${sem} — Subject-wise Grades`, 14, startY);

    autoTable(doc, {
      startY: startY + 4,
      head: [['Code', 'Subject', 'Credits', 'Grade']],
      body: grades.map(g => [g.code, g.name, String(g.credits), g.grade.toFixed(1)]),
      theme: 'striped',
      styles: { fontSize: 8 },
    });
  }

  doc.save(`${student.rollNo}_performance_report.pdf`);
}

export function exportSemesterPDF(student: Student, semester: number) {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(`Semester ${semester} Performance Report`, 14, 20);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`${student.name} | ${student.rollNo} | ${student.department}`, 14, 28);
  doc.text(`SGPA: ${student.sgpa[semester - 1]?.toFixed(2) || 'N/A'}`, 14, 34);

  const grades = student.semesterGrades?.[semester];
  if (grades && grades.length > 0) {
    autoTable(doc, {
      startY: 42,
      head: [['Code', 'Subject', 'Credits', 'Grade']],
      body: grades.map(g => [g.code, g.name, String(g.credits), g.grade.toFixed(1)]),
      theme: 'striped',
      styles: { fontSize: 9 },
    });
  }

  doc.save(`${student.rollNo}_semester${semester}_report.pdf`);
}

export function exportStudentsCSV(students: Student[]) {
  const headers = ['Roll No', 'Name', 'Department', 'Year', 'Email', 'Contact', 'Attendance %', 'CGPA', 'Projects', 'Competitions'];
  const rows = students.map(s => [s.rollNo, s.name, s.department, s.year, s.email, s.contact, s.attendance, s.cgpa, s.projects, s.competitions]);

  const csv = [headers, ...rows].map(row => row.map(v => `"${v}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'students_data.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export function exportStudentsExcel(students: Student[]) {
  const data = students.map(s => ({
    'Roll No': s.rollNo,
    'Name': s.name,
    'Department': s.department,
    'Year': s.year,
    'Email': s.email,
    'Contact': s.contact,
    'Attendance %': s.attendance,
    'CGPA': s.cgpa,
    'Projects': s.projects,
    'Competitions': s.competitions,
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Students');
  XLSX.writeFile(wb, 'students_data.xlsx');
}
