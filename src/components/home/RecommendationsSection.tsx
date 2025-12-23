import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import f1 from "@/assets/fabrics/f1.jpg";
import f2 from "@/assets/fabrics/f2.jpg";
import f3 from "@/assets/fabrics/f3.jpg";
import f4 from "@/assets/fabrics/f4.jpg";

const recommendations = [
  {
    id: 1,
    name: "Premium Silk Blend",
    category: "Formal Fabric",
    price: "Rp 450.000/m",
    image: f1,
    seller: "Fabric House",
  },
  {
    id: 2,
    name: "Italian Cotton",
    category: "Casual Fabric",
    price: "Rp 320.000/m",
    image: f2,
    seller: "Milano Textiles",
  },
  {
    id: 3,
    name: "Linen Collection",
    category: "Summer Fabric",
    price: "Rp 280.000/m",
    image: f3,
    seller: "Natural Fabrics",
  },
  {
    id: 4,
    name: "Wool Blend",
    category: "Winter Fabric",
    price: "Rp 520.000/m",
    image: f4,
    seller: "Premium Wool Co",
  },
];

const RecommendationsSection = () => {
  return (
    <section className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4">
            Rekomendasi Kain
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Jelajahi koleksi kain premium kami yang dipilih dari penjual terpercaya di seluruh Indonesia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendations.map((item) => (
            <div
              key={item.id}
              className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute top-3 right-3 w-8 h-8 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <p className="text-xs text-primary font-medium">{item.category}</p>
                  <h3 className="font-semibold text-foreground">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">{item.seller}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
            <Link to="/auth/register">
                <Button variant="hero" size="lg">
                   Browse All Fabrics
                </Button>
            </Link>
        </div>
      </div>
    </section>
  );
};

export default RecommendationsSection;
