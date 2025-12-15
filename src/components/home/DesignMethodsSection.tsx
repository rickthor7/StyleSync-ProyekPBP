import { Palette, Ruler, Shirt, Wand2 } from "lucide-react";
import avatarImage from "@/assets/avatar-design.jpg";

const methods = [
  {
    icon: Wand2,
    title: "Avatar Bertenaga AI",
    description: "Buat avatar digital Anda dengan pengukuran tubuh presisi untuk pas sempurna setiap saat.",
  },
  {
    icon: Palette,
    title: "Kustomisasi Desain",
    description: "Sesuaikan setiap detail - dari leher hingga ujung, tombol hingga saku, jadikan milik Anda.",
  },
  {
    icon: Ruler,
    title: "Pengukuran Presisi",
    description: "Sistem pengukuran cerdas kami memastikan pakaian Anda pas sempurna di tubuh unik Anda.",
  },
  {
    icon: Shirt,
    title: "Virtual Try-On",
    description: "Pratinjau desain kustom Anda pada avatar sebelum menempatkan pesanan.",
  },
];

const DesignMethodsSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4">
            Desain Sempurna Anda
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Metode desain inovatif kami menggabungkan teknologi dengan keahlian untuk menciptakan pakaian yang unik untuk Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={avatarImage}
                alt="Fashion design avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </div>

          {/* Methods Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {methods.map((method, index) => (
              <div
                key={index}
                className="bg-background p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <method.icon className="w-6 h-6 text-accent-foreground group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  {method.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {method.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignMethodsSection;
