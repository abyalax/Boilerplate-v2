import { Search } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
      <div className="text-center fade-in-up">
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg max-w-lg mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/10 p-6 rounded-full bounce-slow">
              <Search className="w-20 h-20 text-primary" />
            </div>
          </div>
          <h1 className="text-6xl font-bold text-card-foreground mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-card-foreground mb-4">Halaman Tidak Ditemukan</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Halaman yang Anda cari tidak dapat ditemukan. Mungkin telah dipindahkan, dihapus, atau URL yang Anda masukkan salah.
          </p>
          <div className="space-y-3">
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-medium transition-colors w-full sm:w-auto">
              Kembali ke Beranda
            </button>
            <button className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-6 py-3 rounded-lg font-medium transition-colors w-full sm:w-auto sm:ml-3">
              Cari Halaman
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

