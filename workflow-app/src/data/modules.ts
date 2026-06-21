export type CategoryKey = "murid" | "pengurusan" | "akademik" | "koko";

export type PortalModule = {
  key: string;
  category: CategoryKey;
  label: string;
  note: string;
  href: string;
  mode: "internal" | "external";
  status: "active" | "legacy" | "beta";
  step: string;
  x: number;
  y: number;
};

export const PORTAL_HUB = {
  title: "Portal SKMKJ",
  url: "portalskmkj.netlify.app",
  href: "/index.html",
};

export const MODULES: PortalModule[] = [
  {
    key: "senaraiNama",
    category: "murid",
    label: "Senarai Nama",
    note: "Cari nama, kelas, rumah sukan & koko",
    href: "/carian-murid.html",
    mode: "internal",
    status: "active",
    step: "01",
    x: 50,
    y: 9,
  },
  {
    key: "kehadiranMurid",
    category: "murid",
    label: "Kehadiran",
    note: "Rekod & semak kehadiran harian",
    href: "https://kehadirankjo.netlify.app/landing-dummy.html",
    mode: "external",
    status: "active",
    step: "02",
    x: 80,
    y: 14,
  },
  {
    key: "pibg",
    category: "murid",
    label: "PIBG",
    note: "Semak bayaran & rekod keluarga",
    href: "https://pibgkjo.netlify.app/",
    mode: "external",
    status: "active",
    step: "03",
    x: 20,
    y: 14,
  },
  {
    key: "kjoGerak",
    category: "pengurusan",
    label: "eGerak",
    note: "Rekod keluar → notifikasi Telegram",
    href: "https://kjogerak.netlify.app/",
    mode: "external",
    status: "active",
    step: "04",
    x: 12,
    y: 38,
  },
  {
    key: "laporanBertugas",
    category: "pengurusan",
    label: "Laporan Bertugas",
    note: "Laporan tugas harian guru bertugas",
    href: "https://kjobertugas.netlify.app/",
    mode: "external",
    status: "active",
    step: "05",
    x: 12,
    y: 62,
  },
  {
    key: "linkPbd",
    category: "akademik",
    label: "PBD Offline",
    note: "Isi Markah PBD offline",
    href: "https://pbdskmkj.netlify.app/",
    mode: "external",
    status: "active",
    step: "06",
    x: 88,
    y: 38,
  },
  {
    key: "analisisPeperiksaan",
    category: "akademik",
    label: "Markah Peperiksaan",
    note: "Import & analisis markah peperiksaan",
    href: "https://school-exam-analysis-qm81.bolt.host/",
    mode: "external",
    status: "beta",
    step: "07",
    x: 88,
    y: 62,
  },
  {
    key: "kokurikulum",
    category: "koko",
    label: "Pencapaian Koko",
    note: "Rekod pencapaian unit kokurikulum",
    href: "https://kokurikulumkjo.netlify.app/",
    mode: "external",
    status: "active",
    step: "08",
    x: 50,
    y: 91,
  },
];

export const FLOW_CANVAS = { width: 1000, height: 620 } as const;

export function percentToFlowPosition(x: number, y: number) {
  return {
    x: (x / 100) * FLOW_CANVAS.width,
    y: (y / 100) * FLOW_CANVAS.height,
  };
}

export const CATEGORY_RING: Record<CategoryKey, string> = {
  murid: "text-murid",
  pengurusan: "text-pengurusan",
  akademik: "text-akademik",
  koko: "text-koko",
};