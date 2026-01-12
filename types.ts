
export enum AbsenceReason {
  CRK = 'Cuti Rehat Khas (CRK)',
  CT = 'Cuti Tahunan / Cuti Rehat',
  CTG = 'Cuti Tanpa Gaji (CTG)',
  Maternity = 'Cuti Bersalin (Maternity)',
  Paternity = 'Cuti Isteri Bersalin (Paternity)',
  Kuarantin = 'Cuti Kuarantin',
  CTR = 'Cuti Tanpa Rekod',
  Mesyuarat = 'Mesyuarat',
  Taklimat = 'Taklimat',
  Kursus = 'Kursus',
  Seminar = 'Seminar',
  Bengkel = 'Bengkel',
  Pengiring = 'Guru Pengiring',
  Sukan = 'Pegawai Sukan',
  Petugas = 'Petugas Rasmi',
  Inovasi = 'Inovasi',
  Penceramah = 'Penceramah',
  Program = 'Program'
}

export interface Teacher {
  id: string;
  name: string;
  role: 'GB' | 'GPK' | 'GURU';
  isExcludedFromRelief: boolean; // Anisa dan Ain
}

export interface TimeSlot {
  period: number;
  time: string;
}

export interface AbsenceRecord {
  id: string;
  date: string;
  day: string;
  teacherId: string;
  reason: AbsenceReason;
  needsRelief: boolean;
}

export interface ReliefEntry {
  period: number;
  time: string;
  subject: string;
  reliefTeacherId: string;
}

export interface ReliefSchedule {
  absentTeacherId: string;
  entries: ReliefEntry[];
}
