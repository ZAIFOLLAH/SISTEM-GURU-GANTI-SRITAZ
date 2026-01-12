
import React, { useState, useEffect, useMemo } from 'react';
import { AbsenceRecord, AbsenceReason, ReliefSchedule } from './types';
import { TEACHERS, REASONS, SCHOOL_LOGO, SIGNATURE_URL, TEACHER_SCHEDULES, TIME_SLOTS } from './constants';
import { generateAllReliefSchedules, countDailyPeriods, getReliefCandidates } from './services/scheduleLogic';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const App: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedDay, setSelectedDay] = useState<string>('');
  const [absences, setAbsences] = useState<AbsenceRecord[]>([]);
  const [reliefSchedules, setReliefSchedules] = useState<{ [key: string]: ReliefSchedule }>({});
  const [activeTab, setActiveTab] = useState<'manage' | 'view-schedule'>('manage');

  const [formTeacherId, setFormTeacherId] = useState<string>('');
  const [formReason, setFormReason] = useState<AbsenceReason>(AbsenceReason.CRK);
  const [formStatus, setFormStatus] = useState<boolean>(true);

  const NON_RELIEF_SUBJECTS = ['TAHAYATUL ILMU', 'PERHIMPUNAN', 'AL-KAHFI / DHUHA', 'REHAT', 'QAILULLAH', 'SOLAT ZUHUR', 'MAKAN TENGAH HARI', 'AKTIVITI MURID', 'KOKURIKULUM'];

  useEffect(() => {
    if (selectedDate) {
      const date = new Date(selectedDate + 'T00:00:00');
      const days = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
      setSelectedDay(days[date.getDay()]);
    }
  }, [selectedDate]);

  const stats = useMemo(() => {
    const totalAbs = absences.length;
    let totalReliefPeriods = 0;
    let filledReliefPeriods = 0;

    Object.values(reliefSchedules).forEach(s => {
      // Hanya kira waktu PdP yang memerlukan ganti
      const teachEntries = s.entries.filter(e => !NON_RELIEF_SUBJECTS.some(nr => e.subject.includes(nr)));
      totalReliefPeriods += teachEntries.length;
      filledReliefPeriods += teachEntries.filter(e => e.reliefTeacherId).length;
    });

    return { totalAbs, totalReliefPeriods, filledReliefPeriods, unfilled: totalReliefPeriods - filledReliefPeriods };
  }, [absences, reliefSchedules]);

  const handleAddAbsence = () => {
    if (!selectedDate || !formTeacherId) return;
    
    if (absences.some(a => a.teacherId === formTeacherId && a.date === selectedDate)) {
      alert("Rekod guru ini sudah ada untuk tarikh yang dipilih.");
      return;
    }

    const daySched = TEACHER_SCHEDULES[selectedDay] || {};
    if (Object.keys(daySched[formTeacherId] || {}).length === 0) {
        alert("Guru ini tiada jadual mengajar pada hari tersebut.");
        return;
    }

    const newAbsence: AbsenceRecord = {
      id: Math.random().toString(36).substr(2, 9),
      date: selectedDate,
      day: selectedDay,
      teacherId: formTeacherId,
      reason: formReason,
      needsRelief: formStatus
    };
    setAbsences(prev => [...prev, newAbsence]);
    setFormTeacherId('');
  };

  const handleGenerate = () => {
    if (absences.length === 0) {
      alert("Sila masukkan sekurang-kurangnya satu rekod ketidakhadiran.");
      return;
    }
    const schedules = generateAllReliefSchedules(absences);
    setReliefSchedules(schedules);
  };

  const exportPDF = () => {
    if (Object.keys(reliefSchedules).length === 0) {
      alert("Sila jana jadual ganti terlebih dahulu.");
      return;
    }

    const doc = new jsPDF();
    const dateObj = new Date(selectedDate + 'T00:00:00');
    const dateFormatted = dateObj.toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' });
    const fullTitleDate = `${dateFormatted} (${selectedDay})`;
    const margin = 20; 
    const pageWidth = doc.internal.pageSize.getWidth();
    
    doc.addImage(SCHOOL_LOGO, 'PNG', margin, 12, 22, 22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(128, 0, 0);
    doc.text('SRITI AL-AZHAR KUALA KANGSAR', pageWidth / 2, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    doc.text('PENJANAAN JADUAL GURU GANTI RASMI', pageWidth / 2, 27, { align: 'center' });
    doc.setFontSize(10);
    doc.text(fullTitleDate, pageWidth / 2, 33, { align: 'center' });
    doc.setDrawColor(128, 0, 0);
    doc.setLineWidth(0.5);
    doc.line(margin, 38, pageWidth - margin, 38);

    let y = 48;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('A. RINGKASAN KETIDAKHADIRAN', margin, y);
    y += 8;
    
    absences.forEach((abs, idx) => {
      const teacher = TEACHERS.find(t => t.id === abs.teacherId);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.text(`${idx + 1}. ${teacher?.name} - SEBAB: ${abs.reason}`, margin + 5, y);
      y += 6;
    });

    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.text('B. JADUAL GANTI TERPERINCI', margin, y);
    y += 6;

    Object.keys(reliefSchedules).forEach(absTeacherId => {
      const absTeacher = TEACHERS.find(t => t.id === absTeacherId);
      const schedule = reliefSchedules[absTeacherId];
      if (schedule.entries.length === 0) return;
      
      if (y > 220) { doc.addPage(); y = 20; }
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(128, 0, 0);
      doc.text(`UNTUK GURU: ${absTeacher?.name}`, margin, y);
      y += 4;
      
      autoTable(doc, {
        startY: y,
        head: [['Waktu', 'Masa', 'Subjek / Peristiwa', 'Guru Ganti']],
        body: schedule.entries.map(e => {
          const isNonRelief = NON_RELIEF_SUBJECTS.some(nr => e.subject.includes(nr));
          return [
            e.period,
            e.time, 
            e.subject, 
            isNonRelief ? '-' : (TEACHERS.find(t => t.id === e.reliefTeacherId)?.name || 'KOSONG')
          ];
        }),
        theme: 'grid',
        headStyles: { fillColor: [128, 0, 0], textColor: [255, 255, 255], fontSize: 9 },
        bodyStyles: { fontSize: 8 },
        margin: { left: margin, right: margin }
      });
      y = (doc as any).lastAutoTable.finalY + 12;
    });

    if (y > 220) { doc.addPage(); y = 20; }
    y += 20;
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'normal');
    doc.text('Disediakan Oleh,', margin, y);
    
    try {
      doc.addImage(SIGNATURE_URL, 'PNG', margin + 10, y + 2, 35, 15);
    } catch (e) {
      console.warn("Signature image could not be loaded");
    }

    y += 22;
    doc.text('_____________________________________', margin, y);
    doc.setFont('helvetica', 'bold');
    doc.text('(SYARIFAH KHAIRIAH BINTI FARID)', margin, y + 6);
    doc.text('GPK KURIKULUM SRITI AL-AZHAR', margin, y + 11);

    doc.save(`Jadual_Ganti_AlAzhar_${selectedDate}.pdf`);
  };

  const getDayScheduleForTeacher = (teacherId: string, day: string) => {
    return TEACHER_SCHEDULES[day]?.[teacherId] || {};
  };

  const getCurrentAssignedCounts = useMemo(() => {
    const counts: { [id: string]: number } = {};
    Object.values(reliefSchedules).forEach(s => {
      s.entries.forEach(e => {
        if (e.reliefTeacherId) {
          counts[e.reliefTeacherId] = (counts[e.reliefTeacherId] || 0) + 1;
        }
      });
    });
    return counts;
  }, [reliefSchedules]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      <div className="bg-white py-4 flex justify-center border-b border-gray-100">
        <img src={SCHOOL_LOGO} alt="SRITI Al-Azhar" className="h-20 w-auto hover:scale-110 transition-transform duration-500" />
      </div>

      <header className="maroon-gradient p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-10 relative z-10 text-center md:text-left">
          <div className="bg-white p-4 rounded-3xl shadow-2xl ring-8 ring-white/10 hidden md:block">
             <img src={SCHOOL_LOGO} alt="Logo" className="h-24 w-24" />
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.4em] uppercase opacity-70 mb-2">Unit Kurikulum & Akademik</p>
            <h1 className="text-5xl font-black tracking-tight">Pengurusan Kurikulum</h1>
            <h2 className="text-3xl font-light mt-1 text-red-100 italic">Sistem Guru Ganti Pintar</h2>
          </div>
        </div>
      </header>

      <nav className="container mx-auto -mt-8 px-4 relative z-20">
        <div className="bg-white/80 backdrop-blur-md p-1.5 rounded-[2rem] shadow-2xl flex gap-1 border border-white max-w-xl mx-auto md:mx-0">
          <button 
            onClick={() => setActiveTab('manage')}
            className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-[1.5rem] font-black transition-all duration-300 ${activeTab === 'manage' ? 'bg-red-800 text-white shadow-xl scale-[1.02]' : 'text-gray-400 hover:bg-gray-100'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" /></svg>
            Kawal Selia
          </button>
          <button 
            onClick={() => setActiveTab('view-schedule')}
            className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-[1.5rem] font-black transition-all duration-300 ${activeTab === 'view-schedule' ? 'bg-red-800 text-white shadow-xl scale-[1.02]' : 'text-gray-400 hover:bg-gray-100'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>
            Jadual Waktu
          </button>
        </div>
      </nav>

      <main className="container mx-auto mt-12 px-4 max-w-7xl">
        {activeTab === 'manage' ? (
          <div className="space-y-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {[
                 { label: 'Tidak Hadir', val: stats.totalAbs, color: 'text-red-700', bg: 'bg-red-50' },
                 { label: 'PdP Perlu Ganti', val: stats.totalReliefPeriods, color: 'text-indigo-700', bg: 'bg-indigo-50' },
                 { label: 'Ganti Diisi', val: stats.filledReliefPeriods, color: 'text-emerald-700', bg: 'bg-emerald-50' },
                 { label: 'Belum Diisi', val: stats.unfilled, color: 'text-orange-700', bg: 'bg-orange-50' }
               ].map((s, idx) => (
                 <div key={idx} className={`${s.bg} p-8 rounded-[2.5rem] border-2 border-white shadow-lg flex flex-col items-center justify-center text-center transform hover:scale-105 transition-transform duration-300`}>
                   <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{s.label}</p>
                   <p className={`text-5xl font-black ${s.color}`}>{s.val}</p>
                 </div>
               ))}
            </div>

            <section className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 maroon-gradient text-white rounded-2xl flex items-center justify-center text-xl font-black shadow-lg">1</div>
                <h2 className="text-3xl font-black text-gray-800">Daftar Ketidakhadiran</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Pilih Tarikh</label>
                  <input type="date" className="w-full bg-gray-50 border-2 border-transparent p-5 rounded-2xl focus:border-red-800 focus:bg-white outline-none transition-all font-bold text-gray-700 shadow-inner" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Hari</label>
                  <div className="w-full bg-red-50 p-5 rounded-2xl font-black text-red-900 border-2 border-red-100 flex items-center justify-between">
                    {selectedDay}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Guru Bercuti</label>
                  <select className="w-full bg-gray-50 border-2 border-transparent p-5 rounded-2xl outline-none focus:border-red-800 focus:bg-white transition-all font-bold text-gray-700 shadow-inner" value={formTeacherId} onChange={(e) => setFormTeacherId(e.target.value)}>
                    <option value="">Pilih Nama Guru...</option>
                    {TEACHERS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Justifikasi / Sebab</label>
                  <select className="w-full bg-gray-50 border-2 border-transparent p-5 rounded-2xl outline-none focus:border-red-800 focus:bg-white transition-all font-bold text-gray-700 shadow-inner" value={formReason} onChange={(e) => setFormReason(e.target.value as AbsenceReason)}>
                    {REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Kategori Ganti</label>
                  <select className="w-full bg-gray-50 border-2 border-transparent p-5 rounded-2xl outline-none focus:border-red-800 focus:bg-white transition-all font-bold text-gray-700 shadow-inner" value={formStatus ? '1' : '0'} onChange={(e) => setFormStatus(e.target.value === '1')}>
                    <option value="1">Sediakan Jadual Ganti</option>
                    <option value="0">Tiada Gantian Diperlukan</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button onClick={handleAddAbsence} className="w-full maroon-gradient text-white py-5 rounded-2xl font-black text-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-3 disabled:opacity-50" disabled={!formTeacherId}>
                    Daftar Rekod
                  </button>
                </div>
              </div>

              {absences.length > 0 && (
                <div className="mt-12 overflow-hidden rounded-[2rem] border-2 border-gray-50 shadow-inner bg-gray-50/50">
                  <table className="w-full text-left">
                    <thead className="bg-white text-gray-400 text-[10px] uppercase font-black tracking-[0.2em] border-b-2 border-gray-50">
                      <tr>
                        <th className="px-8 py-6">Nama Guru</th>
                        <th className="px-8 py-6">Alasan</th>
                        <th className="px-8 py-6">Status Ganti</th>
                        <th className="px-8 py-6 text-right">Tindakan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {absences.map(abs => (
                        <tr key={abs.id} className="bg-white/40 hover:bg-white transition-all group">
                          <td className="px-8 py-6 font-bold text-gray-800">{TEACHERS.find(t => t.id === abs.teacherId)?.name}</td>
                          <td className="px-8 py-6 text-gray-500 font-medium">{abs.reason}</td>
                          <td className="px-8 py-6">
                            <span className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase ${abs.needsRelief ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
                              {abs.needsRelief ? 'Ganti Diperlukan' : 'Bebas Ganti'}
                            </span>
                          </td>
                          <td className="px-8 py-6 text-right">
                            <button onClick={() => setAbsences(prev => prev.filter(a => a.id !== abs.id))} className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all flex items-center justify-center ml-auto">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="space-y-10">
              <div className="maroon-gradient p-12 rounded-[3.5rem] text-white shadow-2xl flex flex-col xl:flex-row justify-between items-center gap-10 border-8 border-white">
                <div className="flex-1 text-center xl:text-left">
                  <h2 className="text-4xl font-black mb-4 tracking-tight">Jana Jadual Ganti Automatik</h2>
                  <p className="text-red-100 text-lg opacity-80 font-medium">Hanya waktu PdP akan diberikan guru ganti. Waktu khas akan dikosongkan.</p>
                </div>
                <button onClick={handleGenerate} className="bg-white text-red-900 px-16 py-6 rounded-[2rem] font-black text-2xl shadow-2xl hover:scale-105 transition-all flex items-center gap-5">
                   Jana Jadual
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {Object.keys(reliefSchedules).map(absId => {
                  const schedule = reliefSchedules[absId];
                  return (
                    <div key={absId} className="bg-white overflow-hidden rounded-[3rem] shadow-xl border border-gray-100 flex flex-col group hover:shadow-2xl transition-all duration-500">
                      <div className="bg-gray-900 p-8 text-white flex justify-between items-center relative overflow-hidden">
                        <div className="absolute -right-10 -bottom-10 opacity-10 rotate-12">
                           <img src={SCHOOL_LOGO} alt="bg" className="w-48 h-48" />
                        </div>
                        <div className="relative z-10">
                           <p className="text-[10px] text-red-500 font-black uppercase tracking-[0.3em] mb-2">Relief Slip Al-Azhar</p>
                           <h3 className="text-2xl font-black truncate max-w-[300px]">{TEACHERS.find(t => t.id === absId)?.name}</h3>
                        </div>
                        <div className="bg-white/10 px-5 py-3 rounded-2xl text-xs font-black border border-white/20 relative z-10">
                          {schedule.entries.filter(e => !NON_RELIEF_SUBJECTS.some(nr => e.subject.includes(nr))).length} PdP
                        </div>
                      </div>
                      <div className="overflow-x-auto p-4">
                        <table className="w-full text-left">
                          <thead className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
                            <tr>
                              <th className="p-4">Waktu</th>
                              <th className="p-4">Masa & Subjek</th>
                              <th className="p-4">Guru Ganti</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-50">
                            {schedule.entries.map(e => {
                              const isNonRelief = NON_RELIEF_SUBJECTS.some(nr => e.subject.includes(nr));
                              return (
                                <tr key={e.period} className={`${isNonRelief ? 'bg-gray-50/50' : 'hover:bg-red-50/40'} transition-all`}>
                                  <td className="p-4">
                                     <div className={`w-10 h-10 rounded-xl ${isNonRelief ? 'bg-gray-200 text-gray-500' : 'maroon-gradient text-white'} flex items-center justify-center font-black text-sm shadow-md`}>{e.period}</div>
                                  </td>
                                  <td className="p-4">
                                    <p className={`font-black text-sm ${isNonRelief ? 'text-gray-400' : 'text-gray-800'}`}>{e.subject}</p>
                                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{e.time}</p>
                                  </td>
                                  <td className="p-4">
                                    {isNonRelief ? (
                                      <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest italic">- Tiada Ganti -</span>
                                    ) : (
                                      <select 
                                        className="w-full p-4 text-xs font-bold bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-red-800 focus:bg-white transition-all shadow-inner" 
                                        value={e.reliefTeacherId} 
                                        onChange={(evt) => {
                                          setReliefSchedules(prev => ({
                                              ...prev,
                                              [absId]: { ...prev[absId], entries: prev[absId].entries.map(entry => entry.period === e.period ? { ...entry, reliefTeacherId: evt.target.value } : entry) }
                                          }));
                                        }}
                                      >
                                          <option value="">-- Calon Guru --</option>
                                          {getReliefCandidates(selectedDay, e.period, absences.map(a => a.teacherId), getCurrentAssignedCounts).map(c => (
                                              <option key={c.id} value={c.id}>
                                                {c.name} ({countDailyPeriods(c.id, selectedDay)} Masa)
                                              </option>
                                          ))}
                                      </select>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <footer className="flex flex-col items-center gap-10 pt-10">
              <button 
                onClick={exportPDF} 
                className="bg-gray-900 text-white px-24 py-8 rounded-[2.5rem] font-black text-2xl shadow-xl hover:-translate-y-2 hover:bg-black transition-all flex items-center gap-6"
              >
                 Muat Turun PDF Rasmi
              </button>
              <div className="text-center space-y-2 opacity-50">
                <img src={SCHOOL_LOGO} alt="footer logo" className="h-12 w-auto mx-auto grayscale opacity-50 mb-4" />
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em]">Unit Kurikulum SRITI Al-Azhar • © 2026</p>
              </div>
            </footer>
          </div>
        ) : (
          <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-gray-100 min-h-[700px]">
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-16 gap-10">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-red-50 rounded-[2rem] flex items-center justify-center text-red-800 text-3xl shadow-inner">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                </div>
                <div>
                  <h2 className="text-4xl font-black text-gray-900 leading-none">Semakan Jadual Guru</h2>
                  <p className="text-gray-400 mt-2 font-bold uppercase tracking-widest text-xs">Arkib Digital SRITI Al-Azhar</p>
                </div>
              </div>
              <div className="w-full max-w-md">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-3 ml-2">Carian Nama Guru</label>
                <select className="w-full bg-gray-50 border-4 border-transparent p-6 rounded-3xl outline-none focus:border-red-100 focus:bg-white font-black text-gray-700 transition-all shadow-xl" value={formTeacherId} onChange={(e) => setFormTeacherId(e.target.value)}>
                   <option value="">Pilih Guru Daripada Senarai...</option>
                   {TEACHERS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
            </div>

            {formTeacherId ? (
              <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="flex flex-col md:flex-row items-center gap-8 mb-12 bg-gray-50 p-8 rounded-[3rem] border border-gray-100">
                   <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg text-4xl font-black text-red-800">
                      {TEACHERS.find(t => t.id === formTeacherId)?.name.charAt(0)}
                   </div>
                   <div className="text-center md:text-left">
                     <h3 className="text-3xl font-black text-gray-800 tracking-tight">{TEACHERS.find(t => t.id === formTeacherId)?.name}</h3>
                     <div className="flex gap-4 mt-2 justify-center md:justify-start">
                       <span className="px-5 py-2 bg-red-800 text-white rounded-full text-[10px] font-black tracking-widest uppercase">{TEACHERS.find(t => t.id === formTeacherId)?.role}</span>
                     </div>
                   </div>
                </div>
                
                <div className="overflow-x-auto rounded-[2.5rem] border border-gray-100 shadow-inner">
                   <table className="w-full border-collapse">
                      <thead>
                         <tr className="bg-gray-900 text-white">
                            <th className="p-6 text-left text-[10px] uppercase font-black tracking-widest">Hari</th>
                            {TIME_SLOTS.map(ts => (
                              <th key={ts.period} className="p-6 text-center min-w-[120px] border-l border-white/5">
                                <span className="block text-sm font-black text-red-500">W{ts.period}</span>
                                <span className="block text-[8px] font-bold text-white/40 tracking-tighter">{ts.time}</span>
                              </th>
                            ))}
                         </tr>
                      </thead>
                      <tbody>
                        {['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat'].map((day) => (
                          <tr key={day} className="group hover:bg-gray-50 transition-colors">
                            <td className="p-6 bg-white font-black text-xs uppercase tracking-widest text-gray-400 group-hover:text-red-800 transition-colors border-b border-gray-50">{day}</td>
                            {TIME_SLOTS.map(ts => {
                              const subject = getDayScheduleForTeacher(formTeacherId, day)[ts.period];
                              const isSpecial = NON_RELIEF_SUBJECTS.some(nr => subject?.includes(nr));
                              return (
                                <td key={ts.period} className={`p-6 text-center border-l border-b border-gray-50 transition-all ${subject ? (isSpecial ? 'bg-red-50/50 text-red-900 font-black text-[9px]' : 'bg-gray-100/50 text-gray-800 font-black text-[10px]') : 'text-gray-200'} `}>
                                  <span className="block leading-tight">{subject || '---'}</span>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                   </table>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-40 text-center opacity-30">
                 <h4 className="text-3xl font-black text-gray-400">Pilih Guru Untuk Paparan</h4>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
