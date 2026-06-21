import type { CSSProperties, ReactNode } from "react";

import type { ModuleGuide } from "@/data/module-guides";

import { Hotspot } from "@/components/guide/MiniWindow";
import { KEHADIRAN, SKMKJ } from "@/components/guide/mock-theme";
import { cn } from "@/lib/utils";

type ModuleMockPreviewProps = {
  guide: ModuleGuide;
  activeHighlight: string;
};

function MockPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("rounded-xl border p-2", className)}
      style={{
        borderColor: "rgba(255,255,255,0.7)",
        background: "rgba(255,251,245,0.88)",
        boxShadow: "0 12px 32px rgba(28,33,48,0.08)",
      }}
    >
      {children}
    </div>
  );
}

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span
      className="mb-0.5 block text-[7px] font-bold uppercase tracking-wide"
      style={{ color: SKMKJ.muted }}
    >
      {children}
    </span>
  );
}

function MockBtn({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cn("rounded-lg px-2 py-1.5 text-center text-[9px] font-bold text-white shadow-sm", className)}
      style={style}
    >
      {children}
    </div>
  );
}

function GhostBtn({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("rounded-lg border bg-white px-2 py-1.5 text-center text-[9px] font-bold", className)}
      style={{ borderColor: SKMKJ.line, color: SKMKJ.text }}
    >
      {children}
    </div>
  );
}

function Chip({ children, tone }: { children: ReactNode; tone?: "teal" | "blue" | "red" }) {
  const tones = {
    teal: { bg: SKMKJ.tealLight, color: SKMKJ.teal, border: "rgba(15,118,110,0.25)" },
    blue: { bg: "rgba(37,99,235,0.1)", color: "#1e40af", border: "rgba(37,99,235,0.25)" },
    red: { bg: "rgba(220,38,38,0.1)", color: "#991b1b", border: "rgba(220,38,38,0.25)" },
  };
  const t = tones[tone ?? "teal"];
  return (
    <span
      className="inline-block rounded-full border px-1.5 py-0.5 text-[7px] font-bold"
      style={{ background: t.bg, color: t.color, borderColor: t.border }}
    >
      {children}
    </span>
  );
}

export function ModuleMockPreview({ guide, activeHighlight }: ModuleMockPreviewProps) {
  const h = activeHighlight;

  switch (guide.key) {
    case "hub":
      return (
        <div className="space-y-2 text-[9px]" style={{ color: SKMKJ.text }}>
          <Hotspot active={h === "hero"} className="w-full">
            <div
              className="rounded-2xl border p-3"
              style={{
                borderColor: "rgba(255,255,255,0.75)",
                background:
                  "radial-gradient(circle at top right, rgba(15,118,110,0.12), transparent 28%), linear-gradient(135deg, rgba(255,255,255,0.92), rgba(248,244,237,0.72))",
              }}
            >
              <p className="text-[7px] font-bold uppercase tracking-wide" style={{ color: SKMKJ.teal }}>
                Portal Rasmi
              </p>
              <p className="text-[11px] font-extrabold">SK Mohd Khir Johari</p>
              <p style={{ color: SKMKJ.muted }}>Pusat akses modul sekolah</p>
            </div>
          </Hotspot>
          <div className="flex gap-1.5">
            <Hotspot active={h === "peta"}>
              <GhostBtn className="flex-1">Peta</GhostBtn>
            </Hotspot>
            <GhostBtn className="flex-1">Admin</GhostBtn>
          </div>
          <Hotspot active={h === "modul"}>
            <div className="grid grid-cols-2 gap-1">
              {[
                { label: "Kehadiran", cat: "murid" },
                { label: "PIBG", cat: "murid" },
                { label: "PBD", cat: "akademik" },
                { label: "Koko", cat: "koko" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border px-2 py-1.5 font-semibold"
                  style={{ borderColor: SKMKJ.line, background: "#fff" }}
                >
                  {m.label}
                </div>
              ))}
            </div>
          </Hotspot>
        </div>
      );

    case "senaraiNama":
      return (
        <div className="space-y-1.5 text-[9px]" style={{ color: SKMKJ.text }}>
          <Hotspot active={h === "login"}>
            <div
              className="flex items-center gap-2 rounded-xl border px-2 py-1.5"
              style={{
                borderColor: "rgba(15,118,110,0.18)",
                background: "linear-gradient(135deg, rgba(15,118,110,0.06), rgba(59,130,246,0.04))",
              }}
            >
              <span className="flex-1 text-[8px]">Log masuk @moe-dl.edu.my</span>
              <GhostBtn>Log Masuk</GhostBtn>
            </div>
          </Hotspot>

          <div className="flex items-center gap-1.5">
            <GhostBtn className="size-6 shrink-0 px-0">←</GhostBtn>
            <div>
              <p className="text-[11px] font-extrabold">Carian Murid & KoKo</p>
              <p className="text-[8px]" style={{ color: SKMKJ.muted }}>
                SK Mohd Khir Johari
              </p>
            </div>
          </div>

          <MockPanel>
            <Hotspot active={h === "search"} className="mb-1.5">
              <FieldLabel>Cari Murid</FieldLabel>
              <div
                className="rounded-xl border px-2 py-1.5 pl-5 text-[8px]"
                style={{ borderColor: SKMKJ.line, background: "rgba(255,255,255,0.88)", color: SKMKJ.muted }}
              >
                Taip nama atau IC...
              </div>
            </Hotspot>
            <Hotspot active={h === "filter"}>
              <div className="grid grid-cols-3 gap-1">
                {["Kelas", "Rumah", "Status"].map((f) => (
                  <div key={f}>
                    <FieldLabel>{f}</FieldLabel>
                    <div
                      className="rounded-xl border px-1 py-1 text-center text-[8px]"
                      style={{ borderColor: SKMKJ.line, background: "rgba(255,255,255,0.88)" }}
                    >
                      Semua ▾
                    </div>
                  </div>
                ))}
              </div>
            </Hotspot>
            <div className="mt-1.5 grid grid-cols-4 gap-1">
              {["842", "2", "1", "1"].map((n, i) => (
                <div
                  key={i}
                  className="rounded-xl border p-1 text-center"
                  style={{ borderColor: SKMKJ.line, background: "linear-gradient(145deg,#fff,rgba(248,245,240,0.7))" }}
                >
                  <strong className="block text-[10px]" style={{ color: SKMKJ.teal }}>
                    {n}
                  </strong>
                  <span className="text-[6px] font-semibold" style={{ color: SKMKJ.muted }}>
                    {["Jumlah", "Papar", "Rumah", "KoKo"][i]}
                  </span>
                </div>
              ))}
            </div>
          </MockPanel>

          <Hotspot active={h === "result"}>
            <div className="space-y-1">
              {[
                { name: "Ahmad bin Ali", chips: ["5 Bestari", "BIRU", "Silat"] },
                { name: "Siti Aminah", chips: ["5 Bestari", "MERAH", "Robotic"] },
              ].map((s) => (
                <div
                  key={s.name}
                  className="rounded-xl border p-2"
                  style={{
                    borderColor: SKMKJ.line,
                    background: "linear-gradient(145deg, rgba(255,255,255,0.92), rgba(248,245,240,0.7))",
                  }}
                >
                  <p className="text-[9px] font-bold">{s.name}</p>
                  <div className="mt-1 flex flex-wrap gap-0.5">
                    {s.chips.map((c, i) => (
                      <Chip key={c} tone={i === 1 ? "blue" : "teal"}>
                        {c}
                      </Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Hotspot>
        </div>
      );

    case "kehadiranMurid":
      return (
        <div
          className="relative rounded-2xl border-2 p-3 text-center text-[9px]"
          style={{
            borderColor: KEHADIRAN.line,
            background: `linear-gradient(160deg, ${KEHADIRAN.card} 0%, #f8fafc 100%)`,
            color: KEHADIRAN.text,
          }}
        >
          <Hotspot active={h === "admin-lock"} className="absolute right-1 top-1">
            <div className="grid size-6 place-items-center rounded-full bg-gray-900 text-amber-400 text-[10px]">
              🔒
            </div>
          </Hotspot>
          <p className="font-bold text-[11px]">Portal Kehadiran KJO</p>
          <Hotspot active={h === "back"} className="mt-1 inline-block">
            <span
              className="inline-block rounded-full border px-2 py-0.5 text-[8px] font-bold"
              style={{ borderColor: KEHADIRAN.line, background: "#fff" }}
            >
              ← Portal
            </span>
          </Hotspot>
          <Hotspot active={h === "roles"} className="relative mt-2">
            <div className="grid grid-cols-2 gap-1">
              <Hotspot active={h === "guru-btn"}>
                <MockBtn style={{ background: KEHADIRAN.guru }}>Guru Kelas</MockBtn>
              </Hotspot>
              <MockBtn style={{ background: KEHADIRAN.disiplin }}>Disiplin</MockBtn>
              <MockBtn style={{ background: KEHADIRAN.pentadbir }}>Pentadbir</MockBtn>
              <MockBtn style={{ background: KEHADIRAN.ibubapa }}>Ibu Bapa</MockBtn>
            </div>
          </Hotspot>
        </div>
      );

    case "pibg":
      return (
        <div className="grid grid-cols-[68px_1fr] gap-1.5 text-[9px]" style={{ color: SKMKJ.text }}>
          <Hotspot active={h === "summary"}>
            <div
              className="space-y-1 rounded-xl border p-1.5"
              style={{ borderColor: SKMKJ.line, background: SKMKJ.card }}
            >
              <p className="text-[7px] font-bold uppercase" style={{ color: SKMKJ.muted }}>
                Ringkasan
              </p>
              <div className="rounded-lg border bg-white p-1 text-[8px]" style={{ borderColor: SKMKJ.line }}>
                ✓ 120
              </div>
              <div className="rounded-lg border bg-white p-1 text-[8px]" style={{ borderColor: SKMKJ.line }}>
                ⏳ 15
              </div>
            </div>
          </Hotspot>
          <div className="space-y-1.5">
            <div className="flex gap-1">
              <Hotspot active={h === "tab-semakan"} className="flex-1">
                <MockBtn style={{ background: SKMKJ.teal }}>Semakan</MockBtn>
              </Hotspot>
              <Hotspot active={h === "tab-admin"} className="flex-1">
                <GhostBtn>Admin</GhostBtn>
              </Hotspot>
            </div>
            <Hotspot active={h === "guru-login"}>
              <MockPanel>
                <p className="text-[7px] font-bold uppercase" style={{ color: SKMKJ.muted }}>
                  Login Guru
                </p>
                <p className="text-[10px] font-bold">Semakan pantas kelas</p>
                <div
                  className="mt-1 rounded-lg border px-2 py-1 text-[8px]"
                  style={{ borderColor: SKMKJ.line, color: SKMKJ.muted }}
                >
                  nama@moe-dl.edu.my
                </div>
                <MockBtn className="mt-1" style={{ background: SKMKJ.teal }}>
                  Masuk
                </MockBtn>
              </MockPanel>
            </Hotspot>
          </div>
        </div>
      );

    case "kjoGerak":
      return (
        <div className="space-y-1.5 text-[9px]" style={{ color: SKMKJ.text }}>
          <div
            className="rounded-xl border p-2"
            style={{
              borderColor: SKMKJ.line,
              background:
                "radial-gradient(circle at top right, rgba(15,118,110,0.12), transparent 28%), linear-gradient(135deg, rgba(255,255,255,0.92), rgba(248,244,237,0.72))",
            }}
          >
            <p className="text-[7px] font-bold uppercase" style={{ color: SKMKJ.teal }}>
              Portal Modul SKMKJ
            </p>
            <p className="text-[11px] font-extrabold">eGerak</p>
            <p className="text-[8px]" style={{ color: SKMKJ.muted }}>
              Rekod pergerakan guru dan AKP
            </p>
          </div>
          <Hotspot active={h === "teacher"}>
            <MockPanel>
              <FieldLabel>Nama</FieldLabel>
              <div
                className="rounded-xl border px-2 py-1.5 font-semibold"
                style={{ borderColor: SKMKJ.line, background: "#fff" }}
              >
                Puan Siti Aminah ▾
              </div>
            </MockPanel>
          </Hotspot>
          <Hotspot active={h === "form"}>
            <MockPanel className="space-y-1">
              <div className="grid grid-cols-2 gap-1">
                <div>
                  <FieldLabel>Tarikh Mula</FieldLabel>
                  <div className="rounded-lg border px-1 py-1" style={{ borderColor: SKMKJ.line, background: "#fff" }}>
                    9/6/2026
                  </div>
                </div>
                <div>
                  <FieldLabel>Masa Keluar</FieldLabel>
                  <div className="rounded-lg border px-1 py-1" style={{ borderColor: SKMKJ.line, background: "#fff" }}>
                    10:30
                  </div>
                </div>
              </div>
              <div>
                <FieldLabel>Tempat</FieldLabel>
                <div className="rounded-lg border px-2 py-1" style={{ borderColor: SKMKJ.line, background: "#fff" }}>
                  Kempas
                </div>
              </div>
              <div>
                <FieldLabel>Sebab</FieldLabel>
                <div
                  className="rounded-lg border px-2 py-1.5 text-[8px]"
                  style={{ borderColor: SKMKJ.line, background: "#fff", color: SKMKJ.muted }}
                >
                  CRK - temujanji klinik
                </div>
              </div>
            </MockPanel>
          </Hotspot>
          <Hotspot active={h === "submit"}>
            <MockBtn style={{ background: SKMKJ.teal }}>Hantar Rekod</MockBtn>
          </Hotspot>
          <Hotspot active={h === "telegram"}>
            <div className="space-y-1">
              <p className="text-[8px] font-semibold" style={{ color: "#4d635c" }}>
                ✓ Rekod berjaya dihantar. Telegram dihantar.
              </p>
              <div
                className="rounded-xl border p-2"
                style={{ borderColor: "#229ed9", background: "rgba(34,158,217,0.08)" }}
              >
                <p className="text-[7px] font-bold uppercase" style={{ color: "#229ed9" }}>
                  Telegram · Kumpulan SKMKJ
                </p>
                <p className="mt-0.5 text-[8px] leading-snug">
                  🔴 KELUAR: Puan Siti Aminah
                  <br />
                  📅 Isnin 9/6/2026 · 10:30
                  <br />
                  📍 Kempas · CRK klinik
                </p>
              </div>
            </div>
          </Hotspot>
        </div>
      );

    case "laporanBertugas":
      return (
        <div className="space-y-1.5 text-[9px]" style={{ color: SKMKJ.text }}>
          <Hotspot active={h === "date"}>
            <div className="rounded-lg border bg-white px-2 py-1" style={{ borderColor: SKMKJ.line }}>
              📅 9 Jun 2026 ▾
            </div>
          </Hotspot>
          <Hotspot active={h === "form"}>
            <MockPanel>
              <p className="font-bold">Laporan Tugas Hari Ini</p>
              <div className="mt-1 h-8 rounded-lg border bg-white" style={{ borderColor: SKMKJ.line }} />
              <div className="mt-1 h-6 rounded-lg border bg-white" style={{ borderColor: SKMKJ.line }} />
            </MockPanel>
          </Hotspot>
          <Hotspot active={h === "submit"}>
            <MockBtn style={{ background: SKMKJ.teal }}>Hantar Laporan</MockBtn>
          </Hotspot>
          <Hotspot active={h === "history"}>
            <div
              className="rounded-xl border p-2 font-semibold"
              style={{ borderColor: SKMKJ.line, background: SKMKJ.tealLight, color: SKMKJ.tealDark }}
            >
              📋 Sejarah Laporan
            </div>
          </Hotspot>
        </div>
      );

    case "linkPbd":
      return (
        <div className="space-y-1.5 text-[9px]" style={{ color: SKMKJ.text }}>
          <Hotspot active={h === "menu"}>
            <div className="flex gap-1">
              <MockBtn className="flex-1" style={{ background: "#7c3aed" }}>
                PBD Offline
              </MockBtn>
              <GhostBtn className="flex-1">Manual</GhostBtn>
            </div>
          </Hotspot>
          <Hotspot active={h === "filter"}>
            <div className="grid grid-cols-3 gap-1">
              {["Tahun 5", "BM", "TP4"].map((f) => (
                <div
                  key={f}
                  className="rounded-lg border px-1 py-1 text-center font-semibold"
                  style={{ borderColor: "rgba(124,58,237,0.2)", background: "rgba(124,58,237,0.08)", color: "#6d28d9" }}
                >
                  {f}
                </div>
              ))}
            </div>
          </Hotspot>
          <Hotspot active={h === "grid"}>
            <div className="grid grid-cols-4 gap-0.5 rounded-lg border bg-white p-1" style={{ borderColor: SKMKJ.line }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-4 rounded" style={{ background: "rgba(124,58,237,0.15)" }} />
              ))}
            </div>
          </Hotspot>
          <Hotspot active={h === "chart"}>
            <div className="flex h-14 items-end gap-1 rounded-lg border bg-white p-2" style={{ borderColor: SKMKJ.line }}>
              {[40, 70, 55, 85].map((hgt, i) => (
                <div key={i} className="flex-1 rounded-t" style={{ height: `${hgt}%`, background: "#7c3aed" }} />
              ))}
            </div>
          </Hotspot>
        </div>
      );

    case "analisisPeperiksaan":
      return (
        <div className="space-y-1.5 text-[9px]" style={{ color: SKMKJ.text }}>
          <Hotspot active={h === "upload"}>
            <div
              className="rounded-xl border-2 border-dashed p-3 text-center font-semibold"
              style={{ borderColor: SKMKJ.teal, background: SKMKJ.tealLight, color: SKMKJ.tealDark }}
            >
              ⬆ Muat naik Excel
            </div>
          </Hotspot>
          <Hotspot active={h === "select"}>
            <div className="grid grid-cols-3 gap-1">
              {["2026", "Ting 5", "Matematik"].map((f) => (
                <div
                  key={f}
                  className="rounded-lg border px-1 py-1 text-center"
                  style={{ borderColor: SKMKJ.line, background: "#fff" }}
                >
                  {f}
                </div>
              ))}
            </div>
          </Hotspot>
          <Hotspot active={h === "table"}>
            <div className="rounded-lg border bg-white text-[8px]" style={{ borderColor: SKMKJ.line }}>
              <div
                className="grid grid-cols-3 border-b px-1 py-0.5 font-bold"
                style={{ borderColor: SKMKJ.line, background: SKMKJ.tealLight, color: SKMKJ.tealDark }}
              >
                <span>Nama</span>
                <span>Markah</span>
                <span>Gred</span>
              </div>
              <div className="grid grid-cols-3 px-1 py-0.5">
                <span>Ahmad</span>
                <span>88</span>
                <span>A</span>
              </div>
            </div>
          </Hotspot>
          <Hotspot active={h === "chart"}>
            <div
              className="rounded-xl border p-2 font-bold"
              style={{ borderColor: SKMKJ.line, background: SKMKJ.tealLight, color: SKMKJ.tealDark }}
            >
              📊 Graf Prestasi Kelas
            </div>
          </Hotspot>
        </div>
      );

    case "kokurikulum":
      return (
        <div className="space-y-1.5 text-[9px]" style={{ color: SKMKJ.text }}>
          <div
            className="rounded-xl px-2 py-1.5 text-white"
            style={{ background: "linear-gradient(135deg, #0f766e 0%, #0d9488 100%)" }}
          >
            <p className="text-[7px] font-bold uppercase opacity-90">Kokurikulum 2026</p>
            <p className="text-[10px] font-bold">Pencapaian Kokurikulum</p>
          </div>
          <Hotspot active={h === "tab-borang" || h === "tabs"}>
            <div className="flex flex-wrap gap-0.5">
              {["Borang", "Rekod", "Galeri", "Dashboard", "Laporan"].map((t, i) => {
                const active =
                  (h === "tab-borang" && i === 0) || (h === "tabs" && i >= 3);
                return (
                  <div
                    key={t}
                    className="rounded-full px-1.5 py-0.5 font-semibold"
                    style={
                      active
                        ? { background: SKMKJ.teal, color: "#fff" }
                        : { background: SKMKJ.tealLight, color: SKMKJ.tealDark }
                    }
                  >
                    {t}
                  </div>
                );
              })}
            </div>
          </Hotspot>
          <Hotspot active={h === "form"}>
            <MockPanel className="space-y-1">
              <FieldLabel>Unit</FieldLabel>
              <div className="rounded-lg border px-2 py-1" style={{ borderColor: SKMKJ.line, background: "#fff" }}>
                Silat ▾
              </div>
              <FieldLabel>Murid</FieldLabel>
              <div className="rounded-lg border px-2 py-1" style={{ borderColor: SKMKJ.line, background: "#fff" }}>
                Ahmad bin Ali ▾
              </div>
              <div className="rounded-lg border px-2 py-1" style={{ borderColor: SKMKJ.line, background: "#fff" }}>
                Johan MSSD 2026
              </div>
            </MockPanel>
          </Hotspot>
          <Hotspot active={h === "save"}>
            <MockBtn style={{ background: SKMKJ.teal }}>Simpan Pencapaian</MockBtn>
          </Hotspot>
        </div>
      );

    default:
      return (
        <p className="text-xs" style={{ color: SKMKJ.muted }}>
          Pratonton tidak tersedia.
        </p>
      );
  }
}