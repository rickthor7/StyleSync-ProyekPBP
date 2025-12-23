import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Box, Compass, BookOpen, Palette, ChevronRight, ChevronLeft,
  Ruler, FileText, Printer, Download, MessageCircle, CreditCard,
  Users, Sparkles, Shirt, Play, CheckCircle
} from "lucide-react";
import avatarImage from "@/assets/avatar-design.jpg";
import f1 from "@/assets/fabrics/f1.jpg";
import f2 from "@/assets/fabrics/f2.jpg";
import f3 from "@/assets/fabrics/f3.jpg";
import f4 from "@/assets/fabrics/f4.jpg";
import f5 from "@/assets/fabrics/f5.jpg";
import p1 from "@/assets/tailor/p1.jpg";
import p2 from "@/assets/tailor/p2.jpg";
import p3 from "@/assets/tailor/p3.jpg";
import p4 from "@/assets/tailor/p4.jpg";
import p5 from "@/assets/tailor/p5.jpg";
import p6 from "@/assets/tailor/p6.jpg";
import p7 from "@/assets/tailor/p7.jpg";
import p8 from "@/assets/tailor/p8.jpg";
import p9 from "@/assets/tailor/p9.jpg";

type ProjectView = "main" | "3d-configurator" | "explore-tailors" | "explore-designs" | "tutorials" | "create-fashion" | "design-detail";
type CreateStep = "design" | "fabric" | "tailor" | "complete";


const tailors = [
  { id: 1, name: "Ahmad Sulaiman", specialty: "Traditional & Modern Suits", rating: 4.9, orders: 234, image: p1 },
  { id: 2, name: "Siti Rahayu", specialty: "Evening Gowns & Dresses", rating: 4.8, orders: 189, image: p2 },
  { id: 3, name: "Budi Hartono", specialty: "Casual & Business Wear", rating: 4.7, orders: 156, image: p3 },
  { id: 4, name: "Diana Putri", specialty: "Bridal & Wedding", rating: 5.0, orders: 312, image: p4 },
  { id: 4, name: "Diana Putri", specialty: "Bridal & Wedding", rating: 5.0, orders: 312, image: p5 },
  { id: 5, name: "Diana Putri", specialty: "Bridal & Wedding", rating: 5.0, orders: 312, image: p6 },
  { id: 6, name: "Diana Putri", specialty: "Bridal & Wedding", rating: 5.0, orders: 312, image: p7 },
  { id: 7, name: "Diana Putri", specialty: "Bridal & Wedding", rating: 5.0, orders: 312, image: p8 },
  { id: 8, name: "Diana Putri", specialty: "Bridal & Wedding", rating: 5.0, orders: 312, image: p9 },
];

const designRecommendations = [
  { id: 1, name: "Blazer Modern", category: "Formal", price: "Rp 850.000", image: avatarImage },
  { id: 2, name: "Gaun Elegan", category: "Malam", price: "Rp 1.200.000", image: avatarImage },
  { id: 3, name: "Kemeja Kasual", category: "Kasual", price: "Rp 350.000", image: avatarImage },
  { id: 4, name: "Gaun Pernikahan", category: "Pengantin", price: "Rp 5.500.000", image: avatarImage },
];

const fabrics = [
  { id: 1, name: "Campuran Sutra Premium", price: "Rp 450.000/m", color: "Biru Tengah Malam", image: f1 },
  { id: 2, name: "Katun Italia", price: "Rp 350.000/m", color: "Putih Murni", image: f2 },
  { id: 3, name: "Royal Velvet", price: "Rp 600.000/m", color: "Merah Anggur Gelap", image: f3 },
  { id: 4, name: "Linen Klasik", price: "Rp 280.000/m", color: "Bolu Alami", image: f4 },
  { id: 5, name: "Linen Klasik", price: "Rp 280.000/m", color: "Bolu Alami", image: f5 },
];

const ProjectSection = () => {
  const [view, setView] = useState<ProjectView>("main");
  const [createStep, setCreateStep] = useState<CreateStep>("design");
  const [selectedDesign, setSelectedDesign] = useState<number | null>(null);
  const [selectedFabric, setSelectedFabric] = useState<number | null>(null);
  const [selectedTailor, setSelectedTailor] = useState<number | null>(null);
  const [designDetailId, setDesignDetailId] = useState<number | null>(null);

  const handleStartCreate = () => {
    setView("create-fashion");
    setCreateStep("design");
    setSelectedDesign(null);
    setSelectedFabric(null);
    setSelectedTailor(null);
  };

  const handleNextStep = () => {
    if (createStep === "design" && selectedDesign) {
      setCreateStep("fabric");
    } else if (createStep === "fabric" && selectedFabric) {
      setCreateStep("tailor");
    } else if (createStep === "tailor" && selectedTailor) {
      setCreateStep("complete");
    }
  };

  const handlePrevStep = () => {
    if (createStep === "fabric") {
      setCreateStep("design");
    } else if (createStep === "tailor") {
      setCreateStep("fabric");
    } else if (createStep === "complete") {
      setCreateStep("tailor");
    }
  };

  if (view === "create-fashion") {
    return (
      <div className="space-y-6">
        {/* Step Progress */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" onClick={() => setView("main")}>
              <ChevronLeft className="w-4 h-4 mr-2" /> Kembali ke Proyek
            </Button>
            <h2 className="text-xl font-bold font-serif text-foreground">Buat Fashion Anda</h2>
            <div />
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {[
              { step: "design", label: "Desain" },
              { step: "fabric", label: "Kain" },
              { step: "tailor", label: "Penjahit" },
              { step: "complete", label: "Selesai" },
            ].map((item, index) => (
              <div key={item.step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  createStep === item.step 
                    ? "bg-primary text-primary-foreground" 
                    : index < ["design", "fabric", "tailor", "complete"].indexOf(createStep)
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}>
                  {index < ["design", "fabric", "tailor", "complete"].indexOf(createStep) ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span className={`ml-2 text-sm ${createStep === item.step ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                  {item.label}
                </span>
                {index < 3 && <ChevronRight className="w-4 h-4 mx-4 text-muted-foreground" />}
              </div>
            ))}
          </div>

          {/* Step Content */}
          {createStep === "design" && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Pilih Desain Anda</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {designRecommendations.map((design) => (
                  <div
                    key={design.id}
                    onClick={() => { setView("design-detail"); setDesignDetailId(design.id); }}
                    className={`bg-background rounded-xl border-2 p-4 cursor-pointer transition-all ${
                      selectedDesign === design.id ? "border-primary shadow-lg" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="aspect-[3/4] rounded-lg overflow-hidden mb-3">
                      <img src={design.image} alt={design.name} className="w-full h-full object-cover" />
                    </div>
                    <h4 className="font-medium text-foreground">{design.name}</h4>
                    <p className="text-sm text-muted-foreground">{design.category}</p>
                    <p className="text-primary font-bold mt-2">{design.price}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {createStep === "fabric" && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Pilih Kain Anda</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {fabrics.map((fabric) => (
                  <div
                    key={fabric.id}
                    onClick={() => setSelectedFabric(fabric.id)}
                    className={`bg-background rounded-xl border-2 p-4 cursor-pointer transition-all ${
                      selectedFabric === fabric.id ? "border-primary shadow-lg" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="aspect-video rounded-lg overflow-hidden mb-3">
                      <img src={fabric.image} alt={fabric.name} className="w-full h-full object-cover" />
                    </div>
                    <h4 className="font-medium text-foreground">{fabric.name}</h4>
                    <p className="text-sm text-muted-foreground">{fabric.color}</p>
                    <p className="text-primary font-bold mt-2">{fabric.price}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {createStep === "tailor" && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Pilih Penjahit Anda</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tailors.map((tailor) => (
                  <div
                    key={tailor.id}
                    onClick={() => setSelectedTailor(tailor.id)}
                    className={`bg-background rounded-xl border-2 p-4 cursor-pointer transition-all flex gap-4 ${
                      selectedTailor === tailor.id ? "border-primary shadow-lg" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={tailor.image} alt={tailor.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{tailor.name}</h4>
                      <p className="text-sm text-muted-foreground">{tailor.specialty}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-sm text-primary font-medium">⭐ {tailor.rating}</span>
                        <span className="text-sm text-muted-foreground">{tailor.orders} orders</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {createStep === "complete" && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Pesanan Selesai!</h3>
              <p className="text-muted-foreground mb-6">Pesanan fashion Anda telah dikirimkan. Penjahit akan menghubungi Anda segera.</p>
              <div className="bg-background rounded-xl border border-border p-6 max-w-md mx-auto text-left">
                <h4 className="font-semibold text-foreground mb-4">Ringkasan Pesanan</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Desain:</span>
                    <span className="text-foreground">{designRecommendations.find(d => d.id === selectedDesign)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Kain:</span>
                    <span className="text-foreground">{fabrics.find(f => f.id === selectedFabric)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Penjahit:</span>
                    <span className="text-foreground">{tailors.find(t => t.id === selectedTailor)?.name}</span>
                  </div>
                </div>
              </div>
              <Button className="mt-6" onClick={() => setView("main")}>
                Kembali ke Proyek
              </Button>
            </div>
          )}

          {/* Navigation Buttons */}
          {createStep !== "complete" && (
            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={handlePrevStep} disabled={createStep === "design"}>
                <ChevronLeft className="w-4 h-4 mr-2" /> Sebelumnya
              </Button>
              <Button 
                onClick={handleNextStep}
                disabled={
                  (createStep === "design" && !selectedDesign) ||
                  (createStep === "fabric" && !selectedFabric) ||
                  (createStep === "tailor" && !selectedTailor)
                }
              >
                Selanjutnya <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === "design-detail") {
    const design = designRecommendations.find(d => d.id === designDetailId);
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => { setView("create-fashion"); setCreateStep("design"); }}>
            <ChevronLeft className="w-4 h-4 mr-2" /> Kembali
          </Button>
          <h2 className="text-2xl font-bold font-serif text-foreground">Detail Desain</h2>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          {!design ? (
            <div className="p-6">Design not found.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <div className="aspect-[3/4] rounded-lg overflow-hidden mb-4">
                  <img src={design.image} alt={design.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{design.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">Category: {design.category}</p>
                <p className="text-primary font-bold mb-4">{design.price}</p>
                <p className="text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque euismod, nibh eu convallis cursus, urna nisl varius lectus, ac auctor lorem lorem vel ipsum.</p>

                <div className="flex gap-3 mt-6">
                  <Button variant="outline" onClick={() => { setView("create-fashion"); setCreateStep("design"); }}>Back to Selection</Button>
                  <Button onClick={() => { setSelectedDesign(design.id); setView("create-fashion"); setCreateStep("fabric"); }}>Use This Design</Button>
                </div>
              </div>

              <div className="bg-background rounded-xl border border-border p-4">
                <h4 className="font-medium text-foreground mb-3">Other Info</h4>
                <div className="text-sm text-muted-foreground">Placeholder for sizes, tags, designer notes, or more images.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === "3d-configurator") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => setView("main")}>
            <ChevronLeft className="w-4 h-4 mr-2" /> Kembali
          </Button>
          <h2 className="text-2xl font-bold font-serif text-foreground">Pembuat Konfigurasi 3D</h2>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="aspect-[16/9] bg-gradient-to-br from-primary/5 to-secondary/20 flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Box className="w-16 h-16 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Penampil Fashion 3D</h3>
              <p className="text-muted-foreground mb-4">Lihat desain kustom Anda dalam 3D interaktif</p>
              <div className="flex gap-4 justify-center">
                <Button variant="outline">
                  <Shirt className="w-4 h-4 mr-2" /> Putar Model
                </Button>
                <Button>
                  <Download className="w-4 h-4 mr-2" /> Unduh Pola
                </Button>
              </div>
            </div>
          </div>

          {/* 3D Controls */}
          <div className="p-6 border-t border-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-background rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground">Perbesar</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Button size="sm" variant="outline">-</Button>
                  <span className="text-foreground font-medium">100%</span>
                  <Button size="sm" variant="outline">+</Button>
                </div>
              </div>
              <div className="bg-background rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground">Tampilan</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Button size="sm" variant="outline">Depan</Button>
                  <Button size="sm" variant="outline">Belakang</Button>
                </div>
              </div>
              <div className="bg-background rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground">Warna</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <div className="w-6 h-6 rounded-full bg-primary border-2 border-border cursor-pointer" />
                  <div className="w-6 h-6 rounded-full bg-secondary border-2 border-border cursor-pointer" />
                  <div className="w-6 h-6 rounded-full bg-accent border-2 border-border cursor-pointer" />
                </div>
              </div>
              <div className="bg-background rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground">Kain</p>
                <Button size="sm" variant="outline" className="mt-2">Ubah</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === "explore-tailors") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => setView("main")}>
            <ChevronLeft className="w-4 h-4 mr-2" /> Kembali
          </Button>
          <h2 className="text-2xl font-bold font-serif text-foreground">Jelajahi Penjahit</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tailors.map((tailor) => (
            <div key={tailor.id} className="bg-card rounded-xl border border-border p-6 flex gap-6">
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                <img src={tailor.image} alt={tailor.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-foreground text-lg">{tailor.name}</h3>
                <p className="text-muted-foreground">{tailor.specialty}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-primary font-medium">⭐ {tailor.rating}</span>
                  <span className="text-muted-foreground">{tailor.orders} completed orders</span>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm">Pilih Penjahit</Button>
                  <Button size="sm" variant="outline">Lihat Profil</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (view === "explore-designs") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => setView("main")}>
            <ChevronLeft className="w-4 h-4 mr-2" /> Kembali
          </Button>
          <h2 className="text-2xl font-bold font-serif text-foreground">Rekomendasi Desain</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {designRecommendations.map((design) => (
            <div key={design.id} className="bg-card rounded-xl border border-border overflow-hidden">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={design.image} alt={design.name} className="w-full h-full object-cover hover:scale-105 transition-transform" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground">{design.name}</h3>
                <p className="text-sm text-muted-foreground">{design.category}</p>
                <p className="text-primary font-bold mt-2">{design.price}</p>
                <Button className="w-full mt-3" size="sm">Gunakan Desain</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (view === "tutorials") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => setView("main")}>
            <ChevronLeft className="w-4 h-4 mr-2" /> Kembali
          </Button>
          <h2 className="text-2xl font-bold font-serif text-foreground">Tutorial Proyek</h2>
        </div>
      </div>
    );
  }

  // Main Project View
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-serif text-foreground">Proyek Anda</h2>
        <Button onClick={handleStartCreate}>
          <Sparkles className="w-4 h-4 mr-2" /> Buat Fashion
        </Button>
      </div>

      {/* Main Menu Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 3D Configurator */}
        <div 
          onClick={() => setView("3d-configurator")}
          className="bg-card rounded-xl border border-border p-6 cursor-pointer hover:border-primary/50 hover:shadow-lg transition-all group"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
            <Box className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-bold text-foreground mb-2">Pembuat Konfigurasi 3D</h3>
          <p className="text-muted-foreground text-sm">Lihat dan sesuaikan desain Anda dalam model 3D interaktif</p>
          <h3 className="text-lg font-bold text-foreground mb-4">Jelajahi</h3>
          <div className="space-y-2">
            <button 
              onClick={() => setView("explore-tailors")}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-background hover:bg-accent transition-colors"
            >
              <span className="text-foreground">Penjahit</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            <button 
              onClick={() => setView("explore-designs")}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-background hover:bg-accent transition-colors"
            >
              <span className="text-foreground">Desain Rekomendasi</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Current Project Preview */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="text-lg font-bold text-foreground mb-6">Proyek Saat Ini</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Avatar */}
          <div className="bg-background rounded-xl border border-border p-4">
            <h4 className="font-medium text-foreground mb-3">Avatar Anda</h4>
            <div className="aspect-[3/4] rounded-lg overflow-hidden bg-accent mb-3">
              <img src={avatarImage} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <Button variant="outline" size="sm" className="w-full">Edit Avatar</Button>
          </div>

          {/* Fabric */}
          <div className="bg-background rounded-xl border border-border p-4">
            <h4 className="font-medium text-foreground mb-3">Kain Pilihan</h4>
            <div className="aspect-video rounded-lg overflow-hidden bg-accent mb-3">
              <img src={f1} alt="Fabric" className="w-full h-full object-cover" />
            </div>
            <p className="text-sm text-muted-foreground">Campuran Sutra Premium</p>
            <p className="text-primary font-bold text-sm">Rp 450.000/m</p>
            <Button variant="outline" size="sm" className="w-full mt-3">Ubah Kain</Button>
          </div>

          {/* Tailor */}
          <div className="bg-background rounded-xl border border-border p-4">
            <h4 className="font-medium text-foreground mb-3">Penjahit Anda</h4>
            <div className="aspect-square rounded-lg overflow-hidden bg-accent mb-3">
              <img src={p1} alt="Tailor" className="w-full h-full object-cover" />
            </div>
            <p className="font-medium text-foreground text-sm">Ahmad Sulaiman</p>
            <p className="text-xs text-muted-foreground">Setelan Tradisional & Modern</p>
            <Button size="sm" className="w-full mt-3">Hubungi Penjahit</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectSection;
