import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Heart, Sparkles, Search } from "lucide-react";
import avatarImage from "@/assets/fabrics/f1.jpg";

const allDesigns = [
  { id: 1, name: "Gaun Malam Elegan", style: "Formal", mood: "Berkelas", price: "Rp 2,500,000", image: avatarImage },
  { id: 2, name: "Gaun Musim Panas Kasual", style: "Kasual", mood: "Ceria", price: "Rp 850,000" },
  { id: 3, name: "Set Blazer Bisnis", style: "Formal", mood: "Profesional", price: "Rp 3,500,000" },
  { id: 4, name: "Hoodie Streetwear", style: "Streetwear", mood: "Keren", price: "Rp 650,000" },
  { id: 5, name: "Gaun Maxi Floral", style: "Musim Panas", mood: "Romantis", price: "Rp 1,200,000" },
  { id: 6, name: "Setelan Jas Tailor", style: "Formal", mood: "Percaya Diri", price: "Rp 4,500,000" },
  { id: 7, name: "Atasan Bohemian", style: "Kasual", mood: "Bebas", price: "Rp 450,000" },
  { id: 8, name: "Mantel Musim Dingin", style: "Musim Dingin", mood: "Hangat", price: "Rp 2,800,000" },
  { id: 9, name: "Gaun Pesta Payet", style: "Malam", mood: "Glamor", price: "Rp 2,100,000" },
  { id: 10, name: "Set Pakaian Olahraga", style: "Sporty", mood: "Energik", price: "Rp 750,000" },
  { id: 11, name: "Kemeja Pantai Linen", style: "Musim Panas", mood: "Santai", price: "Rp 380,000" },
  { id: 12, name: "Celana Kargo", style: "Streetwear", mood: "Perkotaan", price: "Rp 750,000" },
];

const AllDesigns = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<number[]>([]);
  const [search, setSearch] = useState("");

  const filteredDesigns = allDesigns.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.style.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center h-16 gap-4">
            <Button variant="ghost" onClick={() => navigate("/dashboard/user")}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
            <h1 className="text-xl font-bold font-serif text-foreground">Semua Rekomendasi Desain</h1>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search designs..."
            className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredDesigns.map((design) => (
            <div key={design.id} className="bg-card rounded-xl border border-border overflow-hidden group">
              <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
              </div>
              <div className="p-4">
                <div className="flex gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">{design.style}</span>
                  <span className="text-xs px-2 py-0.5 bg-secondary/10 text-secondary-foreground rounded-full">{design.mood}</span>
                </div>
                <h3 className="font-semibold text-foreground text-sm">{design.name}</h3>
                <p className="text-primary font-bold mt-2 text-sm">{design.price}</p>
                <Button
                  className="w-full mt-3"
                  size="sm"
                  variant={favorites.includes(design.id) ? "default" : "outline"}
                  onClick={() => toggleFavorite(design.id)}
                >
                  <Heart className={`w-4 h-4 mr-2 ${favorites.includes(design.id) ? "fill-current" : ""}`} />
                  {favorites.includes(design.id) ? "Favorited" : "Favorite"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AllDesigns;
