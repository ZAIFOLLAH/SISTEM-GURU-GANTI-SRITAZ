
import { Teacher, TimeSlot, AbsenceReason } from './types';

export const SCHOOL_LOGO = 'https://cloud-d.edupage.org/cloud?z%3A3x6e2OLsM5FxRl1dmLj9aIwefjQlmJauEtIQOkuAz2CR9z4TXsrNISDSOBE%2FwCPpnC1n4PqBWzd%2Fh%2FfLHCErRQ%3D%3D';
// Sila gantikan URL di bawah dengan pautan tandatangan yang sebenar
export const SIGNATURE_URL = 'https://i.imgur.com/fSoW5lV.png'; 

export const TEACHERS: Teacher[] = [
  { id: 'T1', name: 'MOHAMAD ZAIFOLLAH BIN OSMAN', role: 'GB', isExcludedFromRelief: true },
  { id: 'T2', name: 'SYARIFAH KHAIRIAH BINTI FARID', role: 'GPK', isExcludedFromRelief: false },
  { id: 'T3', name: 'SYUKIRAH HAWATI BINTI HARED', role: 'GPK', isExcludedFromRelief: false },
  { id: 'T4', name: 'ADIBAH HANIS BINTI SAIFUL ADLAN', role: 'GPK', isExcludedFromRelief: false },
  { id: 'T5', name: 'NURUL FARHANAH BINTI ZAIPUL ANUAR', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T6', name: 'SAIDUSSYAZWI BIN ABD WAHAP', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T7', name: 'MUHAMMAD ALIFF BIN KAMIL NASURUDDIN', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T8', name: 'NUR MUHAMMAD SHAHRIL AIMAN BIN MUSIRIN', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T9', name: 'NUR AZLIN BINTI ABDUL SALIM', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T10', name: 'EDDIE HIDAYAT QAUF BIN HUSAIN', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T11', name: 'AZIZI AMERUL SHAFIQ BIN ANUAR', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T12', name: 'NURDIYANA AQILAH BINTI HARED', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T13', name: 'MUHAMMAD UZAIR BIN MUHAMAD ZAKUAN', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T14', name: 'NUR SHATIRAH BINTI SAIFUL ADLAN', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T15', name: 'ZAINATUL AKMA BINTI MAHMUD', role: 'GURU', isExcludedFromRelief: false },
  { id: 'T16', name: 'MUHAMMAD UMAIR BIN MUHAMAD ZAKUAN', role: 'GURU', isExcludedFromRelief: false },
];

export const TIME_SLOTS: TimeSlot[] = [
  { period: 1, time: '7:20 - 7:30' },
  { period: 2, time: '7:30 - 8:00' },
  { period: 3, time: '8:00 - 8:30' },
  { period: 4, time: '8:30 - 9:00' },
  { period: 5, time: '9:00 - 9:30' },
  { period: 6, time: '9:30 - 10:00' },
  { period: 7, time: '10:00 - 10:30' },
  { period: 8, time: '10:30 - 11:00' },
  { period: 9, time: '11:00 - 11:30' },
  { period: 10, time: '11:30 - 12:00' },
  { period: 11, time: '12:00 - 12:30' },
  { period: 12, time: '12:30 - 13:00' },
  { period: 13, time: '13:00 - 13:30' },
  { period: 14, time: '13:30 - 14:00' },
  { period: 15, time: '14:00 - 14:30' },
  { period: 16, time: '14:30 - 15:00' },
  { period: 17, time: '15:00 - 15:30' },
  { period: 18, time: '15:30 - 16:00' },
];

export const REASONS = Object.values(AbsenceReason);

const generateSchedules = () => {
  const sched: { [day: string]: { [teacherId: string]: { [period: number]: string } } } = { 
    'Isnin': {}, 'Selasa': {}, 'Rabu': {}, 'Khamis': {}, 'Jumaat': {} 
  };

  const COMMON_SLOTS = {
    'Isnin': { 1: 'TAHAYATUL ILMU', 13: 'QAILULLAH', 14: 'SOLAT ZUHUR', 15: 'MAKAN TENGAH HARI' },
    'Selasa': { 1: 'TAHAYATUL ILMU', 13: 'QAILULLAH', 14: 'SOLAT ZUHUR', 15: 'MAKAN TENGAH HARI' },
    'Rabu': { 1: 'TAHAYATUL ILMU', 13: 'QAILULLAH', 14: 'SOLAT ZUHUR', 15: 'MAKAN TENGAH HARI', 16: 'AKTIVITI MURID', 17: 'KOKURIKULUM', 18: 'KOKURIKULUM' },
    'Khamis': { 1: 'TAHAYATUL ILMU', 13: 'QAILULLAH', 14: 'SOLAT ZUHUR', 15: 'MAKAN TENGAH HARI' },
    'Jumaat': { 1: 'TAHAYATUL ILMU', 2: 'PERHIMPUNAN', 4: 'AL-KAHFI / DHUHA' }
  };

  // T5: NURUL FARHANAH
  sched['Isnin']['T5'] = { ...COMMON_SLOTS['Isnin'], 2: 'TQS T1', 3: 'TQS T1', 11: 'MT T4', 12: 'MT T4', 16: 'MT T5', 17: 'MT T5' };
  sched['Selasa']['T5'] = { ...COMMON_SLOTS['Selasa'], 2: 'TQS T1', 3: 'TQS T1', 10: 'MT T4', 11: 'MT T4', 16: 'MT T5', 17: 'MT T5' };
  sched['Rabu']['T5'] = { ...COMMON_SLOTS['Rabu'], 2: 'TQS T1', 3: 'TQS T1', 9: 'MT T4', 10: 'MT T4' };
  sched['Khamis']['T5'] = { ...COMMON_SLOTS['Khamis'], 2: 'TQS T1', 3: 'TQS T1', 16: 'MT T5', 17: 'MT T5' };
  sched['Jumaat']['T5'] = { ...COMMON_SLOTS['Jumaat'], 8: 'SEJ T4', 9: 'SEJ T4' };

  // T9: NUR AZLIN
  sched['Isnin']['T9'] = { ...COMMON_SLOTS['Isnin'], 2: 'TQS T5', 3: 'TQS T5', 8: 'MT T2', 9: 'MT T2', 11: 'MT T1', 12: 'MT T1' };
  sched['Selasa']['T9'] = { ...COMMON_SLOTS['Selasa'], 2: 'TQS T5', 3: 'TQS T5', 5: 'PJK T1', 9: 'PS T3', 10: 'PS T3', 11: 'PS T3', 17: 'MT T2', 18: 'MT T2' };
  sched['Rabu']['T9'] = { ...COMMON_SLOTS['Rabu'], 2: 'TQS T5', 3: 'TQS T5', 5: 'PJK T2' };
  sched['Khamis']['T9'] = { ...COMMON_SLOTS['Khamis'], 2: 'TQS T5', 3: 'TQS T5', 8: 'MT T1', 9: 'MT T1', 11: 'MT T2', 12: 'MT T2' };
  sched['Jumaat']['T9'] = { ...COMMON_SLOTS['Jumaat'], 8: 'MT T1', 9: 'MT T1' };

  // T12: NURDIYANA AQILAH
  sched['Isnin']['T12'] = { ...COMMON_SLOTS['Isnin'], 5: 'SN T4', 6: 'SN T4', 9: 'SN T5', 10: 'JW T1', 16: 'SN T1', 17: 'SN T1' };
  sched['Selasa']['T12'] = { ...COMMON_SLOTS['Selasa'], 5: 'SN T6', 6: 'SN T6', 10: 'PAI T5', 12: 'PAI T6', 16: 'JW T1', 17: 'JW T1' };
  sched['Rabu']['T12'] = { ...COMMON_SLOTS['Rabu'], 4: 'JW T2', 5: 'JW T2', 8: 'SG', 11: 'SN T5', 12: 'SN T5' };
  sched['Khamis']['T12'] = { ...COMMON_SLOTS['Khamis'], 4: 'JW T2', 5: 'JW T2', 6: 'JW T2', 8: 'SN T4', 16: 'SN T1', 18: 'PAI T4' };
  sched['Jumaat']['T12'] = { ...COMMON_SLOTS['Jumaat'], 9: 'SN T6' };

  // T14: NUR SHATIRAH
  sched['Isnin']['T14'] = { ...COMMON_SLOTS['Isnin'], 4: 'BI T1', 5: 'BI T1', 10: 'BI T3', 11: 'BI T3', 16: 'LITERASI BM', 17: 'LITERASI BM' };
  sched['Selasa']['T14'] = { ...COMMON_SLOTS['Selasa'], 8: 'LITERASI BM', 9: 'LITERASI BM', 11: 'BI T1', 12: 'BI T1', 17: 'BI T3', 18: 'BI T3' };
  sched['Rabu']['T14'] = { ...COMMON_SLOTS['Rabu'], 4: 'BI T3', 5: 'BI T3', 9: 'BI T1', 11: 'MT T3', 12: 'MT T3' };
  sched['Khamis']['T14'] = { ...COMMON_SLOTS['Khamis'], 4: 'LITERASI BM', 5: 'LITERASI BM', 9: 'BI T1', 11: 'MT T3', 12: 'MT T3', 17: 'BI T3', 18: 'BI T3' };
  sched['Jumaat']['T14'] = { ...COMMON_SLOTS['Jumaat'], 7: 'MT T3', 8: 'MT T3' };

  // T8: NUR MUHAMMAD SHAHRIL AIMAN
  sched['Isnin']['T8'] = { ...COMMON_SLOTS['Isnin'], 2: 'TQS T4', 3: 'TQS T4', 8: 'JW T3', 9: 'JW T3', 16: 'BA T3', 18: 'AKH T1' };
  sched['Selasa']['T8'] = { ...COMMON_SLOTS['Selasa'], 2: 'TQS T4', 3: 'TQS T4', 5: 'BA T3', 9: 'BA T2', 16: 'AKH T2' };
  sched['Rabu']['T8'] = { ...COMMON_SLOTS['Rabu'], 2: 'TQS T4', 3: 'TQS T4', 8: 'BA T1', 10: 'AKH T3' };
  sched['Khamis']['T8'] = { ...COMMON_SLOTS['Khamis'], 2: 'TQS T4', 3: 'TQS T4', 6: 'PJK T6', 10: 'JW T3', 12: 'BA T1', 16: 'BA T2', 18: 'AKH T3' };
  sched['Jumaat']['T8'] = { ...COMMON_SLOTS['Jumaat'], 7: 'AKH T2', 9: 'AKH T1' };

  // T10: EDDIE HIDAYAT QAUF
  sched['Isnin']['T10'] = { ...COMMON_SLOTS['Isnin'], 2: 'TQS T6', 3: 'TQS T6', 10: 'BI T2', 11: 'BI T2', 17: 'SN T3', 18: 'SN T3' };
  sched['Selasa']['T10'] = { ...COMMON_SLOTS['Selasa'], 2: 'TQS T6', 3: 'TQS T6', 6: 'PJK T4', 8: 'BI T2', 10: 'SN T2' };
  sched['Rabu']['T10'] = { ...COMMON_SLOTS['Rabu'], 2: 'TQS T6', 3: 'TQS T6', 10: 'BI T2', 11: 'BI T2' };
  sched['Khamis']['T10'] = { ...COMMON_SLOTS['Khamis'], 2: 'TQS T6', 3: 'TQS T6', 5: 'PJK T5', 8: 'BI T2', 9: 'BI T2', 17: 'SEJ T6', 18: 'SEJ T6' };
  sched['Jumaat']['T10'] = { ...COMMON_SLOTS['Jumaat'], 5: 'SN T3', 8: 'SN T2' };

  // T16: MUHAMMAD UMAIR
  sched['Isnin']['T16'] = { ...COMMON_SLOTS['Isnin'], 4: 'BM T3', 5: 'BM T3', 8: 'BM T1', 9: 'BM T1', 17: 'BM T2', 18: 'BM T2' };
  sched['Selasa']['T16'] = { ...COMMON_SLOTS['Selasa'], 4: 'BM T2', 5: 'BM T2', 8: 'BM T1', 9: 'BM T1', 11: 'BM T3', 12: 'BM T3' };
  sched['Rabu']['T16'] = { ...COMMON_SLOTS['Rabu'], 6: 'SEJ T5', 7: 'SEJ T5', 8: 'BM T2', 9: 'BM T2', 11: 'BM T1', 12: 'BM T1' };
  sched['Khamis']['T16'] = { ...COMMON_SLOTS['Khamis'], 4: 'BM T3', 5: 'BM T3', 10: 'BM T1', 11: 'BM T1', 17: 'BM T2', 18: 'BM T2' };
  sched['Jumaat']['T16'] = { ...COMMON_SLOTS['Jumaat'], 9: 'BM T3', 10: 'BM T3' };

  // T6: SAIDUSSYAZWI
  sched['Isnin']['T6'] = { ...COMMON_SLOTS['Isnin'], 2: 'TQS T2', 3: 'TQS T2', 9: 'BI T4', 10: 'BI T4', 17: 'RBT T6', 18: 'RBT T6' };
  sched['Selasa']['T6'] = { ...COMMON_SLOTS['Selasa'], 2: 'TQS T2', 3: 'TQS T2', 4: 'PJK T3', 5: 'PJK T3', 17: 'RBT T4', 18: 'RBT T4' };
  sched['Rabu']['T6'] = { ...COMMON_SLOTS['Rabu'], 2: 'TQS T2', 3: 'TQS T2', 11: 'BI T4', 12: 'BI T4' };
  sched['Khamis']['T6'] = { ...COMMON_SLOTS['Khamis'], 2: 'TQS T2', 3: 'TQS T2', 9: 'BI T4', 10: 'BI T4' };
  sched['Jumaat']['T6'] = { ...COMMON_SLOTS['Jumaat'], 5: 'RBT T5', 6: 'RBT T5' };

  // T7: MUHAMMAD ALIFF
  sched['Isnin']['T7'] = { ...COMMON_SLOTS['Isnin'], 2: 'TQS T3', 3: 'TQS T3', 5: 'SIR T2', 12: 'IBA T3', 16: 'AKI T2' };
  sched['Selasa']['T7'] = { ...COMMON_SLOTS['Selasa'], 2: 'TQS T3', 3: 'TQS T3', 8: 'IBA T3', 10: 'SIR T1', 12: 'SIR T2', 16: 'AKI T3', 18: 'AKI T1' };
  sched['Rabu']['T7'] = { ...COMMON_SLOTS['Rabu'], 2: 'TQS T3', 3: 'TQS T3', 9: 'SIR T3', 10: 'AKI T1' };
  sched['Khamis']['T7'] = { ...COMMON_SLOTS['Khamis'], 2: 'TQS T3', 3: 'TQS T3', 8: 'AKI T3', 10: 'AKI T2', 17: 'SIR T3' };
  sched['Jumaat']['T7'] = { ...COMMON_SLOTS['Jumaat'], 7: 'SIR T1', 8: 'SIR T1' };

  // T13: MUHAMMAD UZAIR
  sched['Isnin']['T13'] = { ...COMMON_SLOTS['Isnin'], 4: 'IBA T2', 6: 'SIR T6', 8: 'SIR T4', 12: 'AKH T5', 16: 'BA T6', 18: 'SIR T5' };
  sched['Selasa']['T13'] = { ...COMMON_SLOTS['Selasa'], 5: 'AQ T4', 7: 'AKH T5', 9: 'BA T6', 10: 'BA T6', 11: 'AQ T5', 12: 'BA T4', 18: 'SIR T6' };
  sched['Rabu']['T13'] = { ...COMMON_SLOTS['Rabu'], 4: 'IBA T1', 5: 'AQ T4', 10: 'AQ T5', 12: 'IBA T2' };
  sched['Khamis']['T13'] = { ...COMMON_SLOTS['Khamis'], 5: 'BA T4', 7: 'SIR T5', 10: 'BA T5', 11: 'BA T5', 12: 'SIR T4', 16: 'AKH T6', 17: 'AKH T6' };
  sched['Jumaat']['T13'] = { ...COMMON_SLOTS['Jumaat'], 5: 'IBA T1', 6: 'IBA T1', 8: 'BA T5', 10: 'AKH T6' };

  // T11: AZIZI AMERUL SHAFIQ
  sched['Isnin']['T11'] = { ...COMMON_SLOTS['Isnin'], 8: 'AKI T5', 9: 'AKI T5', 12: 'AKI T2', 16: 'AKI T4' };
  sched['Selasa']['T11'] = { ...COMMON_SLOTS['Selasa'], 4: 'AQ T1', 8: 'SD', 12: 'AKI T5', 16: 'AKH T4', 18: 'IBA T5' };
  sched['Rabu']['T11'] = { ...COMMON_SLOTS['Rabu'], 5: 'AQ T1', 6: 'AKH T4', 8: 'AQ T3', 10: 'IBA T6', 11: 'IBA T6' };
  sched['Khamis']['T11'] = { ...COMMON_SLOTS['Khamis'], 5: 'IBA T6', 6: 'IBA T4', 10: 'AKI T6', 11: 'AKI T4', 16: 'AQ T3', 17: 'AQ T3', 18: 'IBA T5' };
  sched['Jumaat']['T11'] = { ...COMMON_SLOTS['Jumaat'], 5: 'AQ T2', 8: 'AKI T6', 10: 'IBA T4' };

  // T4: ADIBAH HANIS
  sched['Isnin']['T4'] = { ...COMMON_SLOTS['Isnin'], 5: 'BI T5', 6: 'BI T5', 11: 'BI T6', 12: 'BI T6' };
  sched['Selasa']['T4'] = { ...COMMON_SLOTS['Selasa'], 8: 'BI T5', 9: 'BI T5' };
  sched['Rabu']['T4'] = { ...COMMON_SLOTS['Rabu'], 8: 'BI T5', 9: 'BI T5' };
  sched['Khamis']['T4'] = { ...COMMON_SLOTS['Khamis'], 4: 'PS T1', 5: 'PS T1', 11: 'BI T6', 12: 'BI T6' };
  sched['Jumaat']['T4'] = { ...COMMON_SLOTS['Jumaat'], 5: 'BI T6', 6: 'BI T6', 7: 'BI T6' };

  // T2: SYARIFAH KHAIRIAH
  sched['Isnin']['T2'] = { ...COMMON_SLOTS['Isnin'], 5: 'AQ T6', 8: 'LITERASI JAWI', 9: 'LITERASI JAWI' };
  sched['Selasa']['T2'] = { ...COMMON_SLOTS['Selasa'], 4: 'LITERASI JAWI', 5: 'LITERASI JAWI', 8: 'AQ T6' };
  sched['Rabu']['T2'] = { ...COMMON_SLOTS['Rabu'], 8: 'JW T6', 9: 'JW T6' };
  sched['Khamis']['T2'] = { ...COMMON_SLOTS['Khamis'], 8: 'JW T5', 9: 'JW T5', 16: 'LITERASI JAWI', 17: 'LITERASI JAWI' };
  sched['Jumaat']['T2'] = { ...COMMON_SLOTS['Jumaat'], 5: 'JW T4', 6: 'JW T4' };

  // T3: SYUKIRAH HAWATI
  sched['Isnin']['T3'] = { ...COMMON_SLOTS['Isnin'], 4: 'LITERASI MATH', 5: 'LITERASI MATH', 9: 'MT T6', 10: 'MT T6' };
  sched['Selasa']['T3'] = { ...COMMON_SLOTS['Selasa'], 10: 'MT T6', 11: 'MT T6' };
  sched['Rabu']['T3'] = { ...COMMON_SLOTS['Rabu'], 5: 'MT T6', 6: 'MT T6', 7: 'MT T6', 10: 'LITERASI MATH', 11: 'LITERASI MATH' };
  sched['Khamis']['T3'] = { ...COMMON_SLOTS['Khamis'], 8: 'LITERASI MATH', 9: 'LITERASI MATH' };
  sched['Jumaat']['T3'] = { ...COMMON_SLOTS['Jumaat'], 10: 'PS T2' };

  // T15: ZAINATUL AKMA
  sched['Isnin']['T15'] = { ...COMMON_SLOTS['Isnin'], 8: 'BM T6', 10: 'BM T5', 17: 'BM T4' };
  sched['Selasa']['T15'] = { ...COMMON_SLOTS['Selasa'], 5: 'BM T5', 8: 'BM T4', 16: 'BM T6' };
  sched['Rabu']['T15'] = { ...COMMON_SLOTS['Rabu'], 8: 'BM T4', 11: 'BM T6' };
  sched['Khamis']['T15'] = { ...COMMON_SLOTS['Khamis'], 8: 'BM T6', 11: 'BM T5', 16: 'BM T4' };
  sched['Jumaat']['T15'] = { ...COMMON_SLOTS['Jumaat'], 9: 'BM T5' };

  ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat'].forEach(day => {
    TEACHERS.forEach(teacher => {
      if (!sched[day][teacher.id]) {
        sched[day][teacher.id] = { ...COMMON_SLOTS[day as keyof typeof COMMON_SLOTS] };
      }
    });
  });

  return sched;
};

export const TEACHER_SCHEDULES = generateSchedules();
