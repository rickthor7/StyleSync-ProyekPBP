import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, Upload, Camera, Loader2, CheckCircle, AlertCircle, Ruler
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Measurements {
  tinggi_badan: number;
  berat_badan_estimasi: number;
  lingkar_dada: number;
  lingkar_pinggang: number;
  lingkar_pinggul: number;
  lebar_bahu: number;
  panjang_lengan: number;
  panjang_kaki: number;
  lingkar_leher: number;
  lingkar_lengan_atas: number;
  lingkar_pergelangan_tangan: number;
  lingkar_paha: number;
  lingkar_betis: number;
  panjang_punggung: number;
  confidence: string;
  notes: string;
}

const BodyMeasurementScan = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [measurements, setMeasurements] = useState<Measurements | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("File terlalu besar. Maksimal 10MB.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
        setMeasurements(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      toast.error("Pilih foto terlebih dahulu");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('analyze-body-measurements', {
        body: { imageBase64: selectedImage }
      });

      if (fnError) throw fnError;

      if (data.error) {
        throw new Error(data.error);
      }

      setMeasurements(data.measurements);
      toast.success("Analisis selesai!");
    } catch (err) {
      console.error("Analysis error:", err);
      setError(err instanceof Error ? err.message : "Gagal menganalisis foto");
      toast.error("Gagal menganalisis foto");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const measurementLabels: Record<string, string> = {
    tinggi_badan: "Tinggi Badan",
    berat_badan_estimasi: "Berat Badan (Estimasi)",
    lingkar_dada: "Lingkar Dada",
    lingkar_pinggang: "Lingkar Pinggang",
    lingkar_pinggul: "Lingkar Pinggul",
    lebar_bahu: "Lebar Bahu",
    panjang_lengan: "Panjang Lengan",
    panjang_kaki: "Panjang Kaki",
    lingkar_leher: "Lingkar Leher",
    lingkar_lengan_atas: "Lingkar Lengan Atas",
    lingkar_pergelangan_tangan: "Lingkar Pergelangan Tangan",
    lingkar_paha: "Lingkar Paha",
    lingkar_betis: "Lingkar Betis",
    panjang_punggung: "Panjang Punggung",
  };

  const getUnit = (key: string) => {
    if (key === "berat_badan_estimasi") return "kg";
    return "cm";
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case "high": return "text-green-600 bg-green-100";
      case "medium": return "text-yellow-600 bg-yellow-100";
      case "low": return "text-red-600 bg-red-100";
      default: return "text-muted-foreground bg-muted";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border px-6 py-4">
        <div className="flex items-center gap-4 max-w-6xl mx-auto">
          <Link to="/dashboard/user">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Ruler className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Pemindaian Ukuran Tubuh</h1>
              <p className="text-sm text-muted-foreground">Didukung oleh AI</p>
            </div>
          </div>
        </div>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Upload Foto</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Upload foto seluruh badan (dari kepala sampai kaki) untuk mendapatkan estimasi ukuran yang akurat.
              </p>

              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />

              {!selectedImage ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-border rounded-xl p-12 text-center cursor-pointer hover:border-primary/50 transition-colors"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-foreground font-medium mb-2">Klik untuk upload foto</p>
                  <p className="text-sm text-muted-foreground">JPG, PNG atau WEBP (max 10MB)</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border">
                    <img 
                      src={selectedImage} 
                      alt="Selected" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Ganti Foto
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={handleAnalyze}
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Menganalisis...
                        </>
                      ) : (
                        <>
                          <Ruler className="w-4 h-4 mr-2" />
                          Analisis Ukuran
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="font-semibold text-foreground mb-3">Tips untuk hasil terbaik:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  Gunakan foto full body (dari kepala sampai kaki)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  Kenakan pakaian yang pas/tidak terlalu longgar
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  Berdiri tegak dengan pencahayaan yang baik
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  Background polos lebih baik
                </li>
              </ul>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Hasil Pengukuran</h2>

              {error && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 text-destructive">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-medium">Error</span>
                  </div>
                  <p className="text-sm text-destructive/80 mt-1">{error}</p>
                </div>
              )}

              {!measurements && !error && !isAnalyzing && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Ruler className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">
                    Upload foto dan klik "Analisis Ukuran" untuk melihat hasil
                  </p>
                </div>
              )}

              {isAnalyzing && (
                <div className="text-center py-12">
                  <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
                  <p className="text-foreground font-medium">Menganalisis foto...</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    AI sedang menghitung ukuran tubuh Anda
                  </p>
                </div>
              )}

              {measurements && (
                <div className="space-y-4">
                  {/* Confidence Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Akurasi Estimasi:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getConfidenceColor(measurements.confidence)}`}>
                      {measurements.confidence === "high" ? "Tinggi" : measurements.confidence === "medium" ? "Sedang" : "Rendah"}
                    </span>
                  </div>

                  {/* Measurements Table */}
                  <div className="border border-border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-accent">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Ukuran</th>
                          <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Nilai</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {Object.entries(measurementLabels).map(([key, label]) => (
                          <tr key={key} className="hover:bg-accent/50">
                            <td className="px-4 py-3 text-sm text-foreground">{label}</td>
                            <td className="px-4 py-3 text-sm text-right font-medium text-primary">
                              {measurements[key as keyof Measurements]} {getUnit(key)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Notes */}
                  {measurements.notes && (
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Catatan: </span>
                        {measurements.notes}
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button variant="outline" className="flex-1" onClick={() => {
                      setMeasurements(null);
                      setSelectedImage(null);
                    }}>
                      Scan Ulang
                    </Button>
                    <Button className="flex-1" asChild>
                      <Link to="/dashboard/user">Gunakan Ukuran</Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BodyMeasurementScan;
