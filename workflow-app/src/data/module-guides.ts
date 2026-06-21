import type { CategoryKey } from "@/data/modules";

export type GuideStep = {
  id: string;
  title: string;
  action: string;
  highlight: string;
};

export type ModuleGuide = {
  key: string;
  label: string;
  category: CategoryKey;
  purpose: string;
  audience: string;
  windowTitle: string;
  steps: GuideStep[];
};

export const ECOSYSTEM_GUIDE: ModuleGuide = {
  key: "hub",
  label: "Portal SKMKJ",
  category: "murid",
  purpose: "Pusat digital sekolah — semua modul bermula di sini.",
  audience: "Semua staf, guru dan pentadbir",
  windowTitle: "portalskmkj.netlify.app",
  steps: [
    {
      id: "portal-home",
      title: "Halaman utama portal",
      action: "Buka portal untuk lihat semua modul mengikut kategori (Murid, Pengurusan, Akademik, Koko).",
      highlight: "hero",
    },
    {
      id: "portal-peta",
      title: "Peta ekosistem",
      action: "Klik butang Peta untuk lihat gambaran keseluruhan sistem dan cara guna setiap modul.",
      highlight: "peta",
    },
    {
      id: "portal-modul",
      title: "Pilih modul",
      action: "Setiap kad modul bawa ke sistem berkaitan. Gunakan peta jika tak pasti nak pergi mana.",
      highlight: "modul",
    },
  ],
};

export const MODULE_GUIDES: Record<string, ModuleGuide> = {
  senaraiNama: {
    key: "senaraiNama",
    label: "Senarai Nama",
    category: "murid",
    purpose: "Cari maklumat murid — nama, kelas, rumah sukan dan kokurikulum.",
    audience: "Guru kelas, penyelaras, pentadbir",
    windowTitle: "portalskmkj.netlify.app/carian-murid",
    steps: [
      {
        id: "login",
        title: "Log masuk (opsyenal)",
        action: "Klik Log Masuk Google jika nak simpan carian atau akses fungsi lanjutan.",
        highlight: "login",
      },
      {
        id: "search",
        title: "Taip nama murid",
        action: "Masukkan nama atau sebahagian nama dalam kotak carian.",
        highlight: "search",
      },
      {
        id: "filter",
        title: "Tapis kelas / rumah sukan",
        action: "Pilih kelas, rumah sukan atau unit koko untuk mengecilkan senarai.",
        highlight: "filter",
      },
      {
        id: "result",
        title: "Baca hasil",
        action: "Klik baris murid untuk lihat butiran lengkap dalam panel bawah.",
        highlight: "result",
      },
    ],
  },
  kehadiranMurid: {
    key: "kehadiranMurid",
    label: "Kehadiran Murid",
    category: "murid",
    purpose: "Rekod dan semak kehadiran murid harian mengikut peranan.",
    audience: "Guru kelas, guru disiplin, pentadbir, ibu bapa",
    windowTitle: "kehadirankjo.netlify.app",
    steps: [
      {
        id: "role",
        title: "Pilih peranan anda",
        action: "Pada halaman utama, pilih butang mengikut peranan: Guru, Disiplin, Pentadbir atau Ibu Bapa.",
        highlight: "roles",
      },
      {
        id: "guru",
        title: "Guru — tanda kelas",
        action: "Guru: log masuk → pilih kelas → tandakan Hadir / Tidak Hadir / Lewat untuk setiap murid.",
        highlight: "guru-btn",
      },
      {
        id: "admin",
        title: "Pentadbir — semak laporan",
        action: "Pentadbir: ikon kunci kanan atas → semak statistik dan eksport kehadiran.",
        highlight: "admin-lock",
      },
      {
        id: "back",
        title: "Kembali portal",
        action: "Gunakan pautan Kembali Portal bila selesai.",
        highlight: "back",
      },
    ],
  },
  pibg: {
    key: "pibg",
    label: "PIBG",
    category: "murid",
    purpose: "Semak status bayaran dan rekod keluarga murid.",
    audience: "Guru kelas (semakan), admin PIBG (urus data)",
    windowTitle: "pibgkjo.netlify.app",
    steps: [
      {
        id: "tab-semakan",
        title: "Tab Semakan",
        action: "Guru: kekal di tab Semakan → log masuk guru → cari murid kelas sendiri.",
        highlight: "tab-semakan",
      },
      {
        id: "login-guru",
        title: "Login guru",
        action: "Masukkan emel guru sekolah untuk akses senarai murid kelas.",
        highlight: "guru-login",
      },
      {
        id: "tab-admin",
        title: "Tab Admin",
        action: "Admin PIBG: klik tab Admin → masukkan password → import data & jana resit.",
        highlight: "tab-admin",
      },
      {
        id: "summary",
        title: "Ringkasan bayaran",
        action: "Lihat kad ringkasan di sidebar untuk status bayaran keluarga.",
        highlight: "summary",
      },
    ],
  },
  kjoGerak: {
    key: "kjoGerak",
    label: "eGerak",
    category: "pengurusan",
    purpose: "Rekod pergerakan guru dan AKP — terus hantar ke kumpulan Telegram.",
    audience: "Guru, AKP, guru praktikum",
    windowTitle: "kjogerak.netlify.app",
    steps: [
      {
        id: "teacher",
        title: "Pilih nama guru",
        action: "Pilih nama dari senarai dropdown. Hari dan tarikh hari ini diisi automatik.",
        highlight: "teacher",
      },
      {
        id: "form",
        title: "Isi tarikh, masa, tempat & sebab",
        action: "Lengkapkan tarikh mula/akhir, masa keluar, tempat (contoh: Kempas) dan sebab pergerakan.",
        highlight: "form",
      },
      {
        id: "submit",
        title: "Hantar rekod",
        action: 'Klik butang "Hantar Rekod". Sistem simpan dan terus hantar notifikasi.',
        highlight: "submit",
      },
      {
        id: "telegram",
        title: "Terima mesej Telegram",
        action: 'Status papar "Telegram dihantar" — semak kumpulan Telegram sekolah untuk rekod keluar.',
        highlight: "telegram",
      },
    ],
  },
  laporanBertugas: {
    key: "laporanBertugas",
    label: "Laporan Bertugas",
    category: "pengurusan",
    purpose: "Rekod laporan tugasan harian guru on-call dan bertugas.",
    audience: "Guru bertugas, penyelaras disiplin",
    windowTitle: "kjobertugas.netlify.app",
    steps: [
      {
        id: "pick-date",
        title: "Pilih tarikh",
        action: "Pilih tarikh tugasan dari kalendar atau dropdown.",
        highlight: "date",
      },
      {
        id: "fill",
        title: "Isi laporan",
        action: "Catat kejadian, tindakan diambil dan nama murid terlibat jika ada.",
        highlight: "form",
      },
      {
        id: "submit",
        title: "Hantar",
        action: "Klik Simpan / Hantar — laporan masuk rekod pentadbir.",
        highlight: "submit",
      },
      {
        id: "history",
        title: "Semak sejarah",
        action: "Buka tab sejarah untuk lihat laporan terdahulu.",
        highlight: "history",
      },
    ],
  },
  linkPbd: {
    key: "linkPbd",
    label: "PBD Offline",
    category: "akademik",
    purpose: "Analisis Pentaksiran Bilik Darjah — isi markah TP, analisa kelas & subjek.",
    audience: "Guru mata pelajaran, penyelaras PBD",
    windowTitle: "pbdskmkj.netlify.app",
    steps: [
      {
        id: "open",
        title: "Buka PBD Offline",
        action: "Klik kad PBD Offline dari portal sekolah.",
        highlight: "menu",
      },
      {
        id: "class",
        title: "Pilih kelas & subjek",
        action: "Tapis mengikut tahun, kelas dan mata pelajaran.",
        highlight: "filter",
      },
      {
        id: "mark",
        title: "Masuk / semak markah",
        action: "Isi tahap penguasaan (TP) atau import markah sedia ada.",
        highlight: "grid",
      },
      {
        id: "report",
        title: "Jana analisis",
        action: "Klik analisis untuk lihat graf dan laporan kelas.",
        highlight: "chart",
      },
    ],
  },
  analisisPeperiksaan: {
    key: "analisisPeperiksaan",
    label: "Markah Peperiksaan",
    category: "akademik",
    purpose: "Analisis markah peperiksaan sekolah — import, semak dan banding prestasi.",
    audience: "Guru panitia, pentadbir akademik",
    windowTitle: "school-exam-analysis",
    steps: [
      {
        id: "upload",
        title: "Import markah",
        action: "Muat naik fail Excel/CSV markah peperiksaan.",
        highlight: "upload",
      },
      {
        id: "select",
        title: "Pilih peperiksaan",
        action: "Pilih tahun, tingkatan dan subjek untuk analisis.",
        highlight: "select",
      },
      {
        id: "table",
        title: "Semak jadual",
        action: "Lihat markah murid dalam jadual — klik nama untuk butiran.",
        highlight: "table",
      },
      {
        id: "chart",
        title: "Analisis graf",
        action: "Buka tab graf untuk banding prestasi kelas dan subjek.",
        highlight: "chart",
      },
    ],
  },
  kokurikulum: {
    key: "kokurikulum",
    label: "Pencapaian Koko",
    category: "koko",
    purpose: "Rekod pencapaian murid dalam pertandingan dan aktiviti kokurikulum.",
    audience: "Guru penasihat koko, penyelaras unit",
    windowTitle: "kokurikulumkjo.netlify.app",
    steps: [
      {
        id: "tab-borang",
        title: "Tab Borang",
        action: "Klik tab Borang untuk tambah pencapaian baru.",
        highlight: "tab-borang",
      },
      {
        id: "fill",
        title: "Isi maklumat",
        action: "Pilih unit, nama murid, pertandingan, jawatan dan pencapaian.",
        highlight: "form",
      },
      {
        id: "save",
        title: "Simpan rekod",
        action: "Klik Simpan — data masuk ke tab Rekod.",
        highlight: "save",
      },
      {
        id: "laporan",
        title: "Laporan & dashboard",
        action: "Tab Dashboard / Laporan untuk cetak dan statistik unit.",
        highlight: "tabs",
      },
    ],
  },
};

export function getModuleGuide(key: string): ModuleGuide | null {
  if (key === "hub") return ECOSYSTEM_GUIDE;
  return MODULE_GUIDES[key] ?? null;
}