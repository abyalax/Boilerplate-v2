import { Loader2 } from "lucide-react";

export function Loading() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
      <div className="text-center fade-in-up">
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg pulse-glow max-w-md mx-auto">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Loader2 className="w-16 h-16 text-primary animate-spin" />
              <div className="absolute inset-0 w-16 h-16 border-4 border-primary/20 rounded-full animate-pulse"></div>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-card-foreground mb-3">Memuat...</h1>
          <p className="text-muted-foreground mb-4">
            Sedang memproses permintaan Anda
          </p>
          <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
            <div className="h-full bg-primary rounded-full animate-pulse" style={{width: '60%'}}></div>
          </div>
        </div>
      </div>
    </div>
  );
}