import type { Metadata } from "next";
import { AdArtViewer, type DokumenAdArt } from "@/components/tentang-kami/ad-art-viewer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AD/ART",
  description: "Anggaran Dasar dan Anggaran Rumah Tangga LIPAN RI",
};

const dokumen: DokumenAdArt[] = [
  { id: "ad", judul: "Anggaran Dasar", jumlahHalaman: 21 },
  { id: "art", judul: "Anggaran Rumah Tangga", jumlahHalaman: 10 },
];

export default function AdArtPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="gradient-hero text-white rounded-2xl p-8 mb-8 relative overflow-hidden border-l-4 border-brand-500 ring-1 ring-navy-100">
        <h1 className="text-2xl md:text-3xl font-bold">AD/ART</h1>
        <p className="mt-2 text-navy-200">
          Anggaran Dasar dan Anggaran Rumah Tangga LIPAN RI, ditetapkan di Jakarta pada 9 Juli 2024
        </p>
      </div>

      <AdArtViewer dokumen={dokumen} />

      <p className="mt-4 text-xs text-muted-foreground">
        Dokumen ini adalah salinan untuk dibaca di situs resmi LIPAN RI.
      </p>
    </div>
  );
}
