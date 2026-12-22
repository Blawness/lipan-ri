"use client";

import { useRef, useState } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Ukuran asli tiap gambar halaman (A4 pada 130 dpi). */
const LEBAR = 1075;
const TINGGI = 1521;
const ZOOM = [100, 150, 200];

export interface DokumenAdArt {
  id: string;
  judul: string;
  jumlahHalaman: number;
}

/**
 * Penampil AD/ART khusus baca. Halaman disajikan sebagai gambar yang sudah
 * ber-watermark, dengan tanda tangan, meterai, dan cap diburamkan; PDF aslinya sengaja tidak pernah ada di `public/`.
 *
 * Mematikan klik kanan, seret, dan cetak hanya mempersulit penyalinan —
 * screenshot tetap bisa. Pengaman sebenarnya adalah watermark di gambarnya.
 */
export function AdArtViewer({ dokumen }: { dokumen: DokumenAdArt[] }) {
  const [aktif, setAktif] = useState(dokumen[0]);
  const [zoom, setZoom] = useState(0);
  const area = useRef<HTMLDivElement>(null);

  function pilih(d: DokumenAdArt) {
    setAktif(d);
    area.current?.scrollTo({ top: 0, left: 0 });
  }

  return (
    <div className="rounded-xl border border-navy-100 overflow-hidden print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-100 bg-white p-3">
        <div className="flex flex-wrap gap-2">
          {dokumen.map((d) => (
            <Button
              key={d.id}
              size="sm"
              variant={d.id === aktif.id ? "default" : "outline"}
              aria-pressed={d.id === aktif.id}
              onClick={() => pilih(d)}
            >
              {d.judul}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            aria-label="Perkecil"
            disabled={zoom === 0}
            onClick={() => setZoom(zoom - 1)}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="w-12 text-center text-xs text-muted-foreground">{ZOOM[zoom]}%</span>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Perbesar"
            disabled={zoom === ZOOM.length - 1}
            onClick={() => setZoom(zoom + 1)}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div
        ref={area}
        tabIndex={0}
        role="region"
        aria-label={`Isi ${aktif.judul}`}
        className="h-[75vh] overflow-auto bg-navy-50 p-2 md:p-4 select-none"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        <div className="space-y-4" style={{ width: `${ZOOM[zoom]}%` }}>
          {Array.from({ length: aktif.jumlahHalaman }, (_, i) => (
            // eslint-disable-next-line @next/next/no-img-element -- sudah dikompres; next/image menambah URL varian yang bisa diunduh
            <img
              key={`${aktif.id}-${i}`}
              src={`/dokumen/ad-art/${aktif.id}/${String(i + 1).padStart(2, "0")}.webp`}
              alt={`${aktif.judul} halaman ${i + 1} dari ${aktif.jumlahHalaman}`}
              width={LEBAR}
              height={TINGGI}
              loading={i === 0 ? "eager" : "lazy"}
              draggable={false}
              className="block h-auto w-full bg-white shadow-sm [-webkit-touch-callout:none]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
