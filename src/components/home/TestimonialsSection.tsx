import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Maya Putri",
    role: "Fashion Enthusiast",
    content: "Fitur avatar membantu saya memvisualisasikan persis bagaimana gaun saya akan terlihat. Penjahitnya mengerjakannya dengan sempurna! Saya belum pernah merasa lebih percaya diri mengenakan pakaian.",
    rating: 5,
    avatar: "M",
  },
  {
    id: 2,
    name: "Reza Pratama",
    role: "Business Professional",
    content: "Saya sudah memesan 5 setelan jas sejauh ini, dan semuanya pas sekali. Sistem pengukurannya sangat akurat. Sangat direkomendasikan untuk siapa pun yang membutuhkan pakaian profesional.",
    rating: 5,
    avatar: "R",
  },
  {
    id: 3,
    name: "Budi Speed",
    role: "Wedding Planner",
    content: "Josjis bolo, saya merekomendasikan StyleSync kepada semua klien saya. Kualitasnya konsisten, dan para penjahitnya adalah pengrajin sejati. Pilihan kainnya luar biasa!",
    rating: 5,
    avatar: "B",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4">
            Apa Kata Pelanggan Kami
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Bergabunglah dengan ribuan pelanggan puas yang telah mengubah lemari pakaian mereka dengan pakaian kustom yang dijahit khusus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-background p-6 rounded-xl border border-border relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20" />
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground">{testimonial.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
