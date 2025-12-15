import { Link } from "react-router-dom";
import { Scissors, Instagram, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Scissors className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold font-serif">StyleSync</span>
            </div>
            <p className="text-sm opacity-80">
              Menghubungkan Anda dengan penjahit terampil dan kain premium untuk pakaian pesanan khusus Anda yang sempurna.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm opacity-80">
              <Link to="/" className="hover:opacity-100 transition-opacity">Home</Link>
              <Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link>
              <Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
            </div>
          </div>

          {/* For Users */}
          <div className="space-y-4">
            <h4 className="font-semibold">Join Us</h4>
            <div className="flex flex-col gap-2 text-sm opacity-80">
              <Link to="/auth/register?type=user" className="hover:opacity-100 transition-opacity">Register as User</Link>
              <Link to="/auth/register?type=tailor" className="hover:opacity-100 transition-opacity">Become a Tailor</Link>
              <Link to="/auth/register?type=seller" className="hover:opacity-100 transition-opacity">Become a Seller</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact Us</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <a href="#" className="flex items-center gap-2 hover:opacity-100 transition-opacity">
                <MapPin className="w-4 h-4" />
                <span>Gedung A10 Teknik Informatika UNESA, Ketintang, Surabaya, Indonesia</span>
              </a>
              <a href="tel:+6282141253901" className="flex items-center gap-2 hover:opacity-100 transition-opacity">
                <Phone className="w-4 h-4" />
                <span>+62 821 4125 3901</span>
              </a>
              <a href="mailto:hello@stylesync.com" className="flex items-center gap-2 hover:opacity-100 transition-opacity">
                <Mail className="w-4 h-4" />
                <span>hello@stylesync.com</span>
              </a>
              <a href="https://instagram.com/stylesync" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:opacity-100 transition-opacity">
                <Instagram className="w-4 h-4" />
                <span>@stylesync_id</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/20 mt-8 pt-8 text-center text-sm opacity-60">
          <p>&copy; {new Date().getFullYear()} StyleSync. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
