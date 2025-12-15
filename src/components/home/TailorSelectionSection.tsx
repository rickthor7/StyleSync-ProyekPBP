import { Star, MapPin, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import p1 from "@/assets/tailor/p1.jpg";
import p2 from "@/assets/tailor/p2.jpg";
import p3 from "@/assets/tailor/p3.jpg";
import p4 from "@/assets/tailor/p4.jpg";
import p5 from "@/assets/tailor/p5.jpg";
import p6 from "@/assets/tailor/p6.jpg";


const tailors = [
  {
    id: 1,
    name: "Ahmad Sulaiman",
    specialty: "Traditional & Modern Suits",
    rating: 4.9,
    reviews: 234,
    location: "Jakarta Selatan",
    experience: "15 years",
    image: p1,
  },
  {
    id: 2,
    name: "Siti Rahayu",
    specialty: "Women's Formal Wear",
    rating: 4.8,
    reviews: 189,
    location: "Jakarta Pusat",
    experience: "12 years",
    image: p2,
  },
  {
    id: 3,
    name: "Budi Hartono",
    specialty: "Casual & Streetwear",
    rating: 4.7,
    reviews: 156,
    location: "Bandung",
    experience: "8 years",
    image: p3,
  },
  {
    id: 4,
    name: "Sri Utami",
    specialty: "Casual & Streetwear",
    rating: 4.0,
    reviews: 136,
    location: "Surabaya",
    experience: "4 years",
    image: p4,
  },
  {
    id: 5,
    name: "Annisa Putri",
    specialty: "Sporty & Activewear",
    rating: 4.8,
    reviews: 169,
    location: "Bali",
    experience: "6 years",
    image: p5,
  },
  {
    id: 6,
    name: "Jonathan Wijaya",
    specialty: "Business & Formal Attire",
    rating: 4.8,
    reviews: 200,
    location: "Semarang",
    experience: "6 years",
    image: p6,
  },
];

const TailorSelectionSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4">
            Penjahit Ahli di Layanan Anda
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pilih dari seleksi penjahit kami yang dipilih dengan hati-hati, masing-masing membawa bertahun-tahun pengalaman dan gairah untuk kerajinan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tailors.map((tailor) => (
            <div
              key={tailor.id}
              className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 group"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={tailor.image}
                  alt={tailor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-lg text-foreground">{tailor.name}</h3>
                  <p className="text-sm text-primary">{tailor.specialty}</p>
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-medium">{tailor.rating}</span>
                    <span className="text-muted-foreground">({tailor.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Award className="w-4 h-4" />
                    <span>{tailor.experience}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{tailor.location}</span>
                </div>

                <Button variant="outline" className="w-full">
                  View Profile
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/auth/register">
            <Button variant="hero" size="lg">
              Browse All Tailors
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TailorSelectionSection;
