import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Instagram, Clock, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Pesan Terkirim!",
      description: "Kami akan segera menghubungi Anda.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-accent">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold font-serif text-foreground mb-6">
                Hubungi Kami
              </h1>
              <p className="text-lg text-muted-foreground">
                Punya pertanyaan atau membutuhkan bantuan? Kami di sini untuk membantu Anda dengan perjalanan penjahitan kustom.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold font-serif text-foreground mb-6">Informasi Kontak</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                      <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-accent-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Alamat</h4>
                        <p className="text-muted-foreground">Gedung A10 Teknik Informatika UNESA, Ketintang, Surabaya, Indonesia</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                      <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-accent-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Telepon</h4>
                        <p className="text-muted-foreground">+62 821 4125 3901</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                      <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                        <Mail className="w-5 h-5 text-accent-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Email</h4>
                        <p className="text-muted-foreground">hello@stylesync.com</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                      <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                        <Instagram className="w-5 h-5 text-accent-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Instagram</h4>
                        <a 
                          href="https://instagram.com/stylesync_id" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          @stylesync
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                      <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                        <Clock className="w-5 h-5 text-accent-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Jam Operasional</h4>
                        <p className="text-muted-foreground">Senin - Jumat: 09:00 - 18:00</p>
                        <p className="text-muted-foreground">Sabtu - Minggu: 10:00 - 15:00</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card p-8 rounded-xl border border-border">
                <h2 className="text-2xl font-bold font-serif text-foreground mb-6">Kirim Pesan Kami</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Nama</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                        placeholder="Nama Anda"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                        placeholder="Email Anda"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Subjek</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      placeholder="Bagaimana kami bisa membantu?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Pesan</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                      placeholder="Pesan Anda..."
                    />
                  </div>

                  <Button type="submit" variant="hero" className="w-full">
                    Kirim Pesan
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
