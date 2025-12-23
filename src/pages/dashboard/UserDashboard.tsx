import { useState, useRef } from "react"; // Tambahkan useRef
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Home, Compass, FolderKanban, MessageCircle, User,
  ChevronRight, ChevronLeft, Ruler, CreditCard,
  Users, Sparkles, Shirt, CheckCircle, Star, LogOut, MapPin, Scan,
  Heart, Search, QrCode, Scissors, ArrowRight, ArrowUp,
  Upload, X 
} from "lucide-react";
import f1 from "@/assets/fabrics/f1.jpg";
import f2 from "@/assets/fabrics/f2.jpg";
import f3 from "@/assets/fabrics/f3.jpg";
import f4 from "@/assets/fabrics/f4.jpg";
import f5 from "@/assets/fabrics/f5.jpg";
import f6 from "@/assets/fabrics/f6.jpg";
import p1 from "@/assets/tailor/p1.jpg";
import p2 from "@/assets/tailor/p2.jpg";
import p3 from "@/assets/tailor/p3.jpg";
import p4 from "@/assets/tailor/p4.jpg";
import p5 from "@/assets/tailor/p5.jpg";
import p6 from "@/assets/tailor/p6.jpg";
import d1 from "@/assets/design/d1.png";
import d2 from "@/assets/design/d2.png";
import d3 from "@/assets/design/d3.png";
import d4 from "@/assets/design/d4.png";
import d5 from "@/assets/design/d5.png";
import d6 from "@/assets/design/d6.png";
import d7 from "@/assets/design/d7.png";
import d8 from "@/assets/design/d8.png";
import d9 from "@/assets/design/d9.png";
import d10 from "@/assets/design/d10.png";
import d11 from "@/assets/design/d11.png";
import d12 from "@/assets/design/d12.png";
import d13 from "@/assets/design/d13.png";
import d14 from "@/assets/design/d14.png";
import d15 from "@/assets/design/d15.png";
import d16 from "@/assets/design/d16.png";
import d17 from "@/assets/design/d17.png";
import d18 from "@/assets/design/d18.png";
import d19 from "@/assets/design/d19.png";
import d20 from "@/assets/design/d20.png";
import d21 from "@/assets/design/d21.png";
import d22 from "@/assets/design/d22.png";
import d23 from "@/assets/design/d23.png";
import d24 from "@/assets/design/d24.png";
import d25 from "@/assets/design/d25.png";
import d26 from "@/assets/design/d26.png";
import TailorProfileDialog from "@/components/TailorProfileDialog";
import FabricProfileDialog from "@/components/FabricProfileDialog";
import DesignProfileDialog from "@/components/DesignProfileDialog";
import EditProfileDialog from "@/components/EditProfileDialog";
import { useToast } from "@/hooks/use-toast";

type Tab = "home" | "explore" | "project" | "chat" | "profile";
type ExploreView = "main" | "tailors" | "fabrics" | "designs";
type ProjectView = "main" | "create-fashion";
type CreateStep = "design" | "fabric" | "tailor" | "payment" | "complete";

// AI Recommendations based on mood + style combinations
const getAIRecommendations = (mood: string, style: string) => {
  const recommendations: Record<string, Record<string, { designs: { id: number; name: string; style: string; image: string }[] }>> = {
    happy: {
      minimalist: { designs: [{ id: 1, name: "Coquette Corset Mini Dress", style: "Minimal", image: d20  }, { id: 2, name: "High-Low Lace-Up Skirt", style: "Basic", image: d19 }, { id: 3, name: "Milkmaid Puff Sleeve Crop Top", style: "Modern", image:d18}] },
      classic: { designs: [{ id: 1, name: "Elegant Evening Gown", style: "Classic", image: d12 }] },
      trendy: { designs: [{ id: 1, name: "Oversized Hoodie", style: "Modern", image:d3}] },
      glamor:{ designs:[{id :1,name:"Glamour Sequin Red Carpet Gown" ,style:"Glamor" ,image:d21 }, {id :2,name:"Glam Fringe Halter Cocktail Dress" ,style:"Fun" ,image:d22 }, {id :3,name:"Baroque Brocade Blazer" ,style:"Slim" ,image:d23 }]},
      sporty: { designs: [{ id: 1, name: "Tennis Dress", style: "Active", image:d6}] },
    },
    professional: { 
      minimalist: { designs: [{ id: 1,  name: "Formal Trousers", style: "Sharp", image: d10 }] },
      classic: { designs: [{ id: 1, name: "Tailored Blazer", style: "Corporate", image: d11 }] },
      trendy: { designs: [{ id: 1, name: "Dress Shirt", style: "Fashion Forward", image:d9 }] },
      glamor: { designs: [{ id: 1, name: "Printed Blouse", style: "Individual", image: d16 }] },
      sporty :{ designs:[{id :1,name:"Athletic Fit Jacket" ,style:"Sport Lux", image: d15}]},
    },
    relaxed: {
      minimalist: { designs: [{ id: 1, name: "Soft Linen Pants", style: "Ease", image: d14 }, { id: 2, name: "Summer T-shirt", style: "Minimal", image: d1  }, {id: 3, name: "Clean Cut Short", style: "Minimal", image: d5}] },
      classic: { designs: [{ id: 1, name: "Cashmere Sweater", style: "Timeless Comfort", image: d17 }] },
      trendy: { designs: [{ id: 1, name: "Oversized Hoodie", style: "Chill Vibes", image: d3 }] },
      glamor: { designs: [{ id: 1, name: "Floral Midi Dress", style: "Free Flow", image:d7 }] },
      sporty :{ designs:[{id :1,name:"Motorsport Polo Shirt" ,style:"Sport Lux", image : d24}] },
    },
    elegant: {
      minimalist: { designs: [{ id: 1, name: "Silk Slip Dress", style: "Refined", image: d22 }] },
      classic: { designs: [{ id: 1, name: "Elegant Evening Gown", style: "Timeless Glam", image: d12 }] },
      trendy: { designs: [{ id: 1, name: "High-Low Lace-up Skirt", style: "Glam Modern",image: d19 }] },
      glamor: { designs: [{ id: 1, name: "Glamour Sequin Red Carpet Gown", style: "Boho Glam", image: d21 }] },
      sporty: { designs: [{ id: 1, name: "Tennis Dress", style: "Active Elegance", image: d6}] },
    },
    bold: {
      minimalist: { designs: [{ id: 1, name: "Pleated Denim Skirt", style: "Bold Minimal", image:d25 }, { id: 2, name:"Motorsport Polo Shirt" ,style:"Sport Lux", image:d24 }, { id: 3, name: "Color-block Hoodie", style: "Bold Minimal", image:d26 } ] },
      classic: { designs: [{ id: 1, name: "Red Power Suit", style: "Statement Classic",image: d23 }] },
      trendy: { designs: [{ id: 1, name: "Color-block Hoodie", style: "Electric", image: d26 }] },
      glamor: { designs: [{ id: 1, name: "Winter Leather Jacket", style: "Eclectic", image:d2 }] },
      sporty: { designs: [{ id: 1, name: "Graphic Sports Shirt", style: "Athletic Bold", image:d13}] },
    },
  };

  return recommendations[mood]?.[style]?.designs || [
    { id: 1, name: "Custom Design 1", style: "Personalized", image: d1 },
    { id: 2, name: "Custom Design 2", style: "Unique", image: d2 },
    { id: 3, name: "Custom Design 3", style: "Exclusive", image: d3 },
  ];
};

const expertTailors = [
  { id: 1, name: "Ahmad Sulaiman", specialty: "Traditional & Modern Suits", rating: 4.9, experience: "15 tahun", location: "Jakarta Selatan", orders: 234, image: p1 },
  { id: 2, name: "Siti Rahayu", specialty: "Evening Gowns & Dresses", rating: 4.8, experience: "12 tahun", location: "Bandung", orders: 189, image: p2 },
  { id: 3, name: "Budi Hartono", specialty: "Casual & Business Wear", rating: 4.7, experience: "10 tahun", location: "Surabaya", orders: 156, image: p3 },
];

const tailors = [
  { id: 1, name: "Ahmad Sulaiman", specialty: "Traditional & Modern Suits", rating: 4.9, orders: 234, price: "Rp 150.000", image: p1, experience: "15 tahun", location: "Jakarta Selatan" },
  { id: 2, name: "Siti Rahayu", specialty: "Evening Gowns & Dresses", rating: 4.8, orders: 189, price: "Rp 200.000", image: p2, experience: "12 tahun", location: "Bandung" },
  { id: 3, name: "Budi Hartono", specialty: "Casual & Business Wear", rating: 4.7, orders: 156, price: "Rp 125.000", image: p3, experience: "10 tahun", location: "Surabaya" },
  { id: 4, name: "Diana Putri", specialty: "Bridal & Wedding", rating: 5.0, orders: 312, price: "Rp 350.000", image: p4, experience: "8 tahun", location: "Yogyakarta" },
  { id: 5, name: "Annisa Putri", specialty: "Bridal & Wedding", rating: 4.8, orders: 169, price: "Rp 450.000", image: p5, experience: "6 tahun", location: "Bali" },
  { id: 6, name: "Joko Wijaya", specialty: "Business & Formal Attire", rating: 4.8, orders: 200, price: "Rp 350.000", image: p6, experience: "6 tahun", location: "Semarang" },
];

const fabrics = [
  { id: 1, name: "Premium Silk Blend", price: "Rp 450.000", priceNum: 450000, color: "Sage Green", image: f1, vendor: "Fabric House", category: "Formal" },
  { id: 2, name: "Italian Cotton", price: "Rp 350.000", priceNum: 350000, color: "Brown Tartan", image: f2, vendor: "Textile Prima", category: "Casual" },
  { id: 3, name: "Linen Classic", price: "Rp 280.000", priceNum: 280000, color: "Natural Beige", image: f3, vendor: "Natural Fabrics", category: "Summer" },
  { id: 4, name: "Wool Blend", price: "Rp 520.000", priceNum: 520000, color: "Charcoal Blue", image: f4, vendor: "Winter Textiles", category: "Winter" },
  { id: 5, name: "Polka dot", price: "Rp 380.000", priceNum: 380000, color: "Beige", image: f5, vendor: "Premium Fabrics", category: "Evening" },
  { id: 6, name: "Milano Leather", price: "Rp 600.000", priceNum: 6000000, color: "Tutor Brown", image: f6, vendor: "Leather Textiles", category: "Streetwear" },
];

const styleCategories = [
  { id: 1, name: "Dress", icon: "👗", color: "bg-pink-100" },
  { id: 2, name: "Formal", icon: "👔", color: "bg-blue-100" },
  { id: 3, name: "Casual", icon: "👕", color: "bg-green-100" },
  { id: 4, name: "Streetwear", icon: "🧥", color: "bg-purple-100" },
  { id: 5, name: "Summer", icon: "☀️", color: "bg-yellow-100" },
  { id: 6, name: "Winter", icon: "❄️", color: "bg-cyan-100" },
  { id: 7, name: "Evening", icon: "🌙", color: "bg-indigo-100" },
  { id: 8, name: "Sporty", icon: "🏃", color: "bg-orange-100" },
];


const recommendedDesigns = [
  { id: 1, name: "Linen Blend Top", style: "Formal", mood: "Sophisticated", image: d8, description: "Breathable casual top"},
  { id: 2, name: "Summer Dress", style: "Casual", mood: "Cheerful", image: d7, description: "Light and breezy dress for summer days" },
  { id: 3, name: "Tailored Blazer", style: "Formal", mood: "Professional", image: d11, description: "Sharp and polished look for the office" },
  { id: 4, name: "Oversized Hoodie", style: "Streetwear", mood: "Cool", image: d3, description: "Urban style with a modern twist" },
];

const chatContacts = [
  { id: 1, name: "Ahmad Sulaiman", lastMessage: "Baik, saya sudah lihat pesanannya. Ukurannya sudah sesuai?", time: "2m ago", unread: true },
  { id: 2, name: "Siti Rahayu", lastMessage: "Should be ready by Friday. Thank you for the update!", time: "1h ago", unread: false },
  { id: 3, name: "Budi Hartono", lastMessage: "Perfect, I'll wait for the delivery", time: "3h ago", unread: false },
];

const chatMessagesData: Record<number, { id: number; sender: string; message: string; time: string }[]> = {
  1: [
    { id: 1, sender: "tailor", message: "Selamat pagi! Terima kasih sudah memilih saya.", time: "10:30" },
    { id: 2, sender: "user", message: "Pagi pak, saya ingin konsultasi tentang desain baju.", time: "10:32" },
    { id: 3, sender: "tailor", message: "Baik, saya sudah lihat pesanannya. Ukurannya sudah sesuai?", time: "10:33" },
  ],
  2: [
    { id: 1, sender: "tailor", message: "Hello! Your order is being processed.", time: "09:00" },
    { id: 2, sender: "user", message: "Great! When will it be ready?", time: "09:15" },
    { id: 3, sender: "tailor", message: "Should be ready by Friday. Thank you for the update!", time: "09:20" },
  ],
  3: [
    { id: 1, sender: "tailor", message: "Your blazer is almost finished!", time: "14:00" },
    { id: 2, sender: "user", message: "Wonderful! Can I pick it up tomorrow?", time: "14:30" },
    { id: 3, sender: "tailor", message: "Perfect, I'll wait for the delivery", time: "15:00" },
  ],
};

const fabricColors = ["Sage Green", "Charcoal Blue", "Natural Beige", "Tutor Brown"];
const fabricImages = [
  f1,
  f2,
  f3,
  f4,
  f5,
  f6,
];

const UserDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [exploreView, setExploreView] = useState<ExploreView>("main");
  const [projectView, setProjectView] = useState<ProjectView>("main");
  const [createStep, setCreateStep] = useState<CreateStep>("design");
  const [selectedFabric, setSelectedFabric] = useState<number | null>(null);
  const [selectedTailor, setSelectedTailor] = useState<number | null>(null);
  const [chatMessage, setChatMessage] = useState("");
  const [profileTab, setProfileTab] = useState<"profile" | "history">("profile");
  const [selectedTailorProfile, setSelectedTailorProfile] = useState<typeof expertTailors[0] | null>(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [selectedChatContact, setSelectedChatContact] = useState<typeof chatContacts[0] | null>(null);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  
  const [favoriteTailors, setFavoriteTailors] = useState<number[]>([]);
  const [favoriteDesigns, setFavoriteDesigns] = useState<number[]>([]);
  
  const [selectedFabricProfile, setSelectedFabricProfile] = useState<typeof fabrics[0] | null>(null);
  const [fabricDialogOpen, setFabricDialogOpen] = useState(false);
  const [selectedDesignProfile, setSelectedDesignProfile] = useState<typeof recommendedDesigns[0] | null>(null);
  const [designDialogOpen, setDesignDialogOpen] = useState(false);
  
  const [fabricSearch, setFabricSearch] = useState("");
  const [tailorSearch, setTailorSearch] = useState("");
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [fabricPage, setFabricPage] = useState(1);
  const [tailorPage, setTailorPage] = useState(1);
  const [selectedFabrics, setSelectedFabrics] = useState<number[]>([]);
  
  const [selectedMood, setSelectedMood] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");
  const [showAIResults, setShowAIResults] = useState(false);
  const [aiDesignResults, setAiDesignResults] = useState<{ id: number; name: string; style: string; image:string }[]>([]);

  const [userProfile, setUserProfile] = useState({
    name: "StyleSync User",
    email: "user@stylesync.com",
    phone: "+62 812 3456 7890",
    gender: "Female",
    dob: "1995-03-15",
    address: "Sidoarjo, Indonesia",
  });
  
  const [chatMessages, setChatMessages] = useState<Record<number, { id: number; sender: string; message: string; time: string }[]>>(chatMessagesData);

  // Tambahkan state untuk upload foto
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedInspiration, setSelectedInspiration] = useState<{
  id: number;
  name: string;
  style: string;
  mood: string;
  description: string;
} | null>(null);
  // Fungsi untuk handle upload file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = Array.from(files);
    
    // Validasi file (maks 5MB, format gambar)
    const validFiles = newFiles.filter(file => {
      const isValidType = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type);
      const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB
      
      if (!isValidType) {
        toast({ 
          title: "Format file tidak didukung", 
          description: "Hanya JPG, PNG, dan WEBP yang diperbolehkan",
          variant: "destructive"
        });
        return false;
      }
      
      if (!isValidSize) {
        toast({ 
          title: "File terlalu besar", 
          description: "Maksimum ukuran file adalah 5MB",
          variant: "destructive"
        });
        return false;
      }
      
      return true;
    });

    if (validFiles.length > 0) {
      setUploadedFiles(prev => [...prev, ...validFiles]);
      setIsUploading(true);
      
      // Simulasi proses upload
      setTimeout(() => {
        setIsUploading(false);
        toast({ 
          title: "Upload berhasil", 
          description: `${validFiles.length} foto telah diupload`
        });
      }, 1000);
    }
  };

  // Fungsi untuk menghapus file
  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    toast({ title: "Foto dihapus" });
  };

  // Fungsi untuk trigger file input
  const handleSelectFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

    // TAMBAHKAN setelah fungsi handleSelectFile:
  const handleSelectInspiration = (design: {
    id: number;
    name: string;
    style: string;
    mood: string;
    description: string;
  }) => {
    setSelectedInspiration(design);
    toast({
      title: "Inspirasi dipilih",
      description: `${design.name} telah dipilih sebagai inspirasi`,
    });
  };

  const handleStartCreate = () => {
  setProjectView("create-fashion");
  setCreateStep("design");
  setSelectedFabric(null);
  setSelectedTailor(null);
  setSelectedFabrics([]);
  setUploadedFiles([]);
  setSelectedInspiration(null); // TAMBAHKAN INI
};

  const handleNextStep = () => {
    if (createStep === "design" && (uploadedFiles.length > 0 || selectedInspiration)) {
      setCreateStep("fabric");
    } else if (createStep === "fabric" && (selectedFabric || selectedFabrics.length > 0)) {
      setCreateStep("tailor");
    } else if (createStep === "tailor" && selectedTailor) {
      setCreateStep("payment");
    } else if (createStep === "payment") {
      setCreateStep("complete");
    }
  };

  const handlePrevStep = () => {
    if (createStep === "fabric") setCreateStep("design");
    else if (createStep === "tailor") setCreateStep("fabric");
    else if (createStep === "payment") setCreateStep("tailor");
    else if (createStep === "complete") setCreateStep("payment");
  };

  const handleChatWithTailor = () => {
    setActiveTab("chat");
    setProjectView("main");
  };

  const handleViewTailorProfile = (tailor: typeof expertTailors[0]) => {
    setSelectedTailorProfile(tailor);
    setProfileDialogOpen(true);
  };

  const handleProfileChatClick = () => {
    setProfileDialogOpen(false);
    setActiveTab("chat");
  };

  const handleAddTailorToFavorite = (tailorId: number) => {
    if (favoriteTailors.includes(tailorId)) {
      setFavoriteTailors(prev => prev.filter(id => id !== tailorId));
      toast({ title: "Removed from favorites" });
    } else {
      setFavoriteTailors(prev => [...prev, tailorId]);
      toast({ title: "Added to favorites!" });
    }
  };

  const handleAddDesignToFavorite = (designId: number) => {
    if (favoriteDesigns.includes(designId)) {
      setFavoriteDesigns(prev => prev.filter(id => id !== designId));
      toast({ title: "Removed from favorites" });
    } else {
      setFavoriteDesigns(prev => [...prev, designId]);
      toast({ title: "Added to favorites!" });
    }
  };

  const handleLogout = () => {
    navigate("/");
  };

  const handleProfileSave = (data: typeof userProfile) => {
    setUserProfile(data);
    toast({ title: "Profile updated successfully!" });
  };
  
  const handleSendMessage = () => {
    if (!chatMessage.trim() || !selectedChatContact) return;
    
    const newMessage = {
      id: Date.now(),
      sender: "user",
      message: chatMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setChatMessages(prev => ({
      ...prev,
      [selectedChatContact.id]: [...(prev[selectedChatContact.id] || []), newMessage]
    }));
    
    setChatMessage("");
  };

  // AI RECOMMENDATION HANDLER YANG DINAMIS
  const handleGetAIRecommendations = () => {
    if (selectedMood && selectedStyle) {
      const recommendations = getAIRecommendations(selectedMood, selectedStyle);
      setAiDesignResults(recommendations);
      setShowAIResults(true);
      toast({ title: "AI Recommendations generated based on your preferences!" });
    } else {
      toast({ title: "Please select both mood and personality", variant: "destructive" });
    }
  };

  const getSelectedFabric = () => fabrics.find(f => f.id === selectedFabric);
  const getSelectedTailor = () => tailors.find(t => t.id === selectedTailor);

  const calculateTotal = () => {
    const fabric = getSelectedFabric();
    const tailor = getSelectedTailor();
    const fabricPrice = fabric?.priceNum || 0;
    const tailorPrice = tailor ? parseInt(tailor.price.replace(/[^0-9]/g, '')) : 0;
    const serviceFee = 25000;
    return { fabric: fabricPrice, tailor: tailorPrice, service: serviceFee, total: fabricPrice + tailorPrice + serviceFee };
  };

  const filteredFabrics = fabrics.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(fabricSearch.toLowerCase());
    const matchColor = selectedColors.length === 0 || selectedColors.includes(f.color);
    return matchSearch && matchColor;
  });

  const filteredTailors = tailors
    .filter(t => t.name.toLowerCase().includes(tailorSearch.toLowerCase()))
    .sort((a, b) => {
      const aFav = favoriteTailors.includes(a.id) ? -1 : 1;
      const bFav = favoriteTailors.includes(b.id) ? -1 : 1;
      return aFav - bFav;
    });

  const navItems = [
    { id: "home" as Tab, label: "Beranda", icon: Home },
    { id: "explore" as Tab, label: "Jelajahi", icon: Compass },
    { id: "project" as Tab, label: "Proyek", icon: FolderKanban },
    { id: "chat" as Tab, label: "Obrolan", icon: MessageCircle },
    { id: "profile" as Tab, label: "Profil", icon: User },
  ];

  const renderHome = () => (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8">
        <h1 className="text-3xl font-bold font-serif text-foreground mb-2">Selamat Datang, {userProfile.name}!</h1>
        <p className="text-muted-foreground">Mulai perjalanan fashion kustom Anda hari ini.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div onClick={() => { setActiveTab("project"); handleStartCreate(); }} className="bg-card rounded-xl border border-border p-6 cursor-pointer hover:border-primary/50 transition-all group">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-3"><Sparkles className="w-6 h-6 text-primary" /></div>
          <h3 className="font-bold text-foreground mb-1">Buat Busana</h3>
          <p className="text-sm text-muted-foreground">Mulai membuat desain</p>
        </div>
        <div onClick={() => { setActiveTab("explore"); setExploreView("tailors"); }} className="bg-card rounded-xl border border-border p-6 cursor-pointer hover:border-primary/50 transition-all group">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-3"><Users className="w-6 h-6 text-primary" /></div>
          <h3 className="font-bold text-foreground mb-1">Cari Penjahit</h3>
          <p className="text-sm text-muted-foreground">Temukan penjahit</p>
        </div>
        <div onClick={() => { setActiveTab("explore"); setExploreView("fabrics"); }} className="bg-card rounded-xl border border-border p-6 cursor-pointer hover:border-primary/50 transition-all group">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-3"><Shirt className="w-6 h-6 text-primary" /></div>
          <h3 className="font-bold text-foreground mb-1">Jelajahi Kain</h3>
          <p className="text-sm text-muted-foreground">Pilih kain premium</p>
        </div>
        <Link to="/dashboard/body-scan" className="bg-card rounded-xl border border-border p-6 cursor-pointer hover:border-primary/50 transition-all group">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-3"><Scan className="w-6 h-6 text-primary" /></div>
          <h3 className="font-bold text-foreground mb-1">Pindai Tubuh</h3>
          <p className="text-sm text-muted-foreground">Ukur tubuh dengan AI</p>
        </Link>
      </div>

      {/* AI Recommendation System - YANG DINAMIS */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-6 border border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Sistem Rekomendasi AI</h2>
            <p className="text-sm text-muted-foreground">Rekomendasi desain berdasarkan mood & personality</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Suasana Hati Anda Hari Ini</label>
            <select 
              value={selectedMood} 
              onChange={(e) => { setSelectedMood(e.target.value); setShowAIResults(false); }}
              className="w-full px-4 py-3 bg-card border border-border rounded-lg"
            >
              <option value="">Pilih suasana hati...</option>
              <option value="happy">Bahagia & Ceria</option>
              <option value="professional">Profesional & Percaya Diri</option>
              <option value="relaxed">Santai & Kasual</option>
              <option value="elegant">Elegan & Canggih</option>
              <option value="bold">Berani & Petualang</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Kepribadian Anda</label>
            <select 
              value={selectedStyle} 
              onChange={(e) => { setSelectedStyle(e.target.value); setShowAIResults(false); }}
              className="w-full px-4 py-3 bg-card border border-border rounded-lg"
            >
              <option value="">Pilih gaya Anda...</option>
              <option value="minimalist">Minimalis</option>
              <option value="classic">Klasik</option>
              <option value="trendy">Trendi</option>
              <option value="glamor">Glamor</option>
              <option value="sporty">Sporty</option>
            </select>
          </div>
        </div>

        <Button className="w-full md:w-auto" onClick={handleGetAIRecommendations}>
          <Sparkles className="w-4 h-4 mr-2" />
          Dapatkan Rekomendasi AI
        </Button>

        {showAIResults && (
          <div className="mt-6">
            <h3 className="font-semibold text-foreground mb-4">Rekomendasi Personal Anda</h3>
            <div className="grid grid-cols-3 gap-4">
              {aiDesignResults.map((design) => (
                <div key={design.id} className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={design.image} 
                      alt={design.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-medium text-foreground text-sm">{design.name}</p>
                    <p className="text-xs text-muted-foreground">{design.style}</p>
                    <Button 
                      size="sm" 
                      variant={favoriteDesigns.includes(design.id) ? "default" : "outline"}
                      className="w-full mt-2"
                      onClick={() => handleAddDesignToFavorite(design.id)}
                    >
                      <Heart className={`w-3 h-3 mr-1 ${favoriteDesigns.includes(design.id) ? "fill-current" : ""}`} />
                      {favoriteDesigns.includes(design.id) ? "Difavoritkan" : "Favorite"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Style Categories */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">Jelajahi Berdasarkan Gaya</h2>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {styleCategories.map((style) => (
            <div 
              key={style.id} 
              className={`${style.color} rounded-xl p-4 text-center cursor-pointer hover:scale-105 transition-transform`}
              onClick={() => navigate(`/dashboard/styles?style=${style.name}`)}
            >
              <span className="text-2xl">{style.icon}</span>
              <p className="text-xs font-medium text-foreground mt-1">{style.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Designs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground">Desain Rekomendasi</h2>
          <Button variant="outline" size="sm" onClick={() => navigate("/dashboard/all-designs")}>
            Lihat Semua
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recommendedDesigns.map((design) => (
            <div key={design.id} className="bg-card rounded-xl border border-border overflow-hidden group">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={design.image} 
                  alt={design.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                  onClick={() => { setSelectedDesignProfile(design); setDesignDialogOpen(true); }}
                />
              </div>
              <div className="p-4">
                <div className="flex gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">{design.style}</span>
                  <span className="text-xs px-2 py-0.5 bg-secondary/10 text-secondary-foreground rounded-full">{design.mood}</span>
                </div>
                <h3 className="font-semibold text-foreground text-sm">
                  {design.name}
                </h3>

                <Button
                  size="sm"
                  variant={favoriteDesigns.includes(design.id) ? "default" : "outline"}
                  onClick={() => handleAddDesignToFavorite(design.id)}
                  className="w-full mt-3 flex items-center justify-center gap-2"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favoriteDesigns.includes(design.id) ? "fill-current" : ""
                    }`}
                  />
                  {favoriteDesigns.includes(design.id)
                    ? "Difavoritkan"
                    : "Tambah ke Favorit"}
                </Button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderExplore = () => {
    if (exploreView === "tailors") return (
      <div className="space-y-6">
        <div className="flex items-center gap-4"><Button variant="ghost" onClick={() => setExploreView("main")}><ChevronLeft className="w-4 h-4 mr-2" />Kembali</Button><h2 className="text-2xl font-bold font-serif text-foreground">Jelajahi Penjahit</h2></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{tailors.map((t) => (
          <div key={t.id} className="bg-card rounded-xl border border-border p-6 flex gap-6">
            <div className="w-24 h-24 rounded-lg overflow-hidden"><img src={t.image} alt={t.name} className="w-full h-full object-cover" /></div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground text-lg">{t.name}</h3>
              <p className="text-muted-foreground">{t.specialty}</p>
              <div className="flex items-center gap-4 mt-2"><span className="text-primary font-medium">⭐ {t.rating}</span><span className="text-muted-foreground">{t.orders} orders</span></div>
              <p className="text-foreground font-semibold mt-2">{t.price}/project</p>
              <div className="flex gap-2 mt-3">
                <Button 
                  size="sm" 
                  variant={favoriteTailors.includes(t.id) ? "default" : "outline"}
                  onClick={() => handleAddTailorToFavorite(t.id)}
                >
                  <Heart className={`w-4 h-4 mr-1 ${favoriteTailors.includes(t.id) ? "fill-current" : ""}`} />
                  {favoriteTailors.includes(t.id) ? "Difavoritkan" : "Favorit"}
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleViewTailorProfile({ ...t, experience: t.experience || "5 tahun", location: t.location || "Jakarta" })}>Lihat Profil</Button>
              </div>
            </div>
          </div>
        ))}</div>
      </div>
    );
    if (exploreView === "fabrics") return (
      <div className="space-y-6">
        <div className="flex items-center gap-4"><Button variant="ghost" onClick={() => setExploreView("main")}><ChevronLeft className="w-4 h-4 mr-2" />Kembali</Button><h2 className="text-2xl font-bold font-serif text-foreground">Kain Rekomendasi</h2></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{fabrics.map((f) => (
          <div key={f.id} className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="aspect-square overflow-hidden"><img src={f.image} alt={f.name} className="w-full h-full object-cover hover:scale-105 transition-transform" /></div>
            <div className="p-4">
              <h3 className="font-semibold text-foreground">{f.name}</h3>
              <p className="text-sm text-muted-foreground">{f.color}</p>
              <p className="text-primary font-bold mt-2">{f.price}/m</p>
              <Button className="w-full mt-3" size="sm" onClick={() => { setSelectedFabricProfile(f); setFabricDialogOpen(true); }}>Lihat Detail</Button>
            </div>
          </div>
        ))}</div>
      </div>
    );
    if (exploreView === "designs") return (
      <div className="space-y-6">
        <div className="flex items-center gap-4"><Button variant="ghost" onClick={() => setExploreView("main")}><ChevronLeft className="w-4 h-4 mr-2" />Kembali</Button><h2 className="text-2xl font-bold font-serif text-foreground">Desain Rekomendasi</h2></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{recommendedDesigns.map((d) => (
          <div key={d.id} className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="aspect-square overflow-hidden">
                <img 
                  src={d.image} 
                  alt={d.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                  onClick={() => { setSelectedDesignProfile(d); setDesignDialogOpen(true); }}
                />
              </div>
            <div className="p-4">
              <h3 className="font-semibold text-foreground">{d.name}</h3>
              <p className="text-sm text-muted-foreground">{d.style} • {d.mood}</p>
              <Button 
                className="w-full mt-3" 
                size="sm" 
                variant={favoriteDesigns.includes(d.id) ? "default" : "outline"}
                onClick={() => handleAddDesignToFavorite(d.id)}
              >
                <Heart className={`w-4 h-4 mr-1 ${favoriteDesigns.includes(d.id) ? "fill-current" : ""}`} />
                {favoriteDesigns.includes(d.id) ? "Difavoritkan" : "Favorit"}
              </Button>
            </div>
          </div>
        ))}</div>
      </div>
    );
    return (
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8">
          <h1 className="text-3xl font-bold font-serif text-foreground mb-2">Jelajahi</h1>
          <p className="text-muted-foreground">Temukan penjahit terbaik dan kain berkualitas untuk fashion Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div onClick={() => setExploreView("tailors")} className="bg-card rounded-xl border border-border p-6 cursor-pointer hover:border-primary/50 transition-all group">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-3"><Users className="w-6 h-6 text-primary" /></div>
            <h3 className="font-bold text-foreground mb-1">Jelajahi Penjahit</h3>
            <p className="text-sm text-muted-foreground">Temukan penjahit profesional</p>
          </div>
          <div onClick={() => setExploreView("fabrics")} className="bg-card rounded-xl border border-border p-6 cursor-pointer hover:border-primary/50 transition-all group">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-3"><Shirt className="w-6 h-6 text-primary" /></div>
            <h3 className="font-bold text-foreground mb-1">Kain Rekomendasi</h3>
            <p className="text-sm text-muted-foreground">Koleksi kain premium berkualitas</p>
          </div>
          <div onClick={() => setExploreView("designs")} className="bg-card rounded-xl border border-border p-6 cursor-pointer hover:border-primary/50 transition-all group">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-3"><Sparkles className="w-6 h-6 text-primary" /></div>
            <h3 className="font-bold text-foreground mb-1">Desain Rekomendasi</h3>
            <p className="text-sm text-muted-foreground">Inspirasi desain untuk Anda</p>
          </div>
        </div>

        {/* Expert Tailors Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Penjahit Ahli di Layanan Anda</h2>
            <Button variant="outline" size="sm" onClick={() => setExploreView("tailors")}>Lihat Semua</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {expertTailors.map((tailor) => (
              <div key={tailor.id} className="bg-card rounded-xl border border-border p-5">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <img src={tailor.image} alt={tailor.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{tailor.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{tailor.specialty}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium">{tailor.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Ruler className="w-4 h-4" /><span>{tailor.experience} pengalaman</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" /><span>{tailor.location}</span>
                  </div>
                </div>
                <Button 
                  className="w-full mt-4" 
                  variant={favoriteTailors.includes(tailor.id) ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => handleAddTailorToFavorite(tailor.id)}
                >
                  <Heart className={`w-4 h-4 mr-2 ${favoriteTailors.includes(tailor.id) ? "fill-current" : ""}`} />
                  {favoriteTailors.includes(tailor.id) ? "Difavoritkan" : "Tambah ke Favorit"}
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Fabrics */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Kain Rekomendasi</h2>
            <Button variant="outline" size="sm" onClick={() => setExploreView("fabrics")}>Lihat Semua</Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {fabrics.slice(0, 4).map((fabric) => (
              <div key={fabric.id} className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img src={fabric.image} alt={fabric.name} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground text-sm">{fabric.name}</h3>
                  <p className="text-xs text-muted-foreground">{fabric.color}</p>
                  <p className="text-primary font-bold mt-2 text-sm">{fabric.price}/m</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Designs */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Desain Rekomendasi</h2>
            <Button variant="outline" size="sm" onClick={() => navigate("/dashboard/all-designs")}>Lihat Semua</Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recommendedDesigns.slice(0, 4).map((design) => (
              <div key={design.id} className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={design.image} 
                    alt={design.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                    onClick={() => { setSelectedDesignProfile(design); setDesignDialogOpen(true); }}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground text-sm">{design.name}</h3>
                  <p className="text-xs text-muted-foreground">{design.style}</p>
                  <Button 
                    className="w-full mt-2" 
                    size="sm" 
                    variant={favoriteDesigns.includes(design.id) ? "default" : "outline"}
                    onClick={() => handleAddDesignToFavorite(design.id)}
                  >
                    <Heart className={`w-4 h-4 mr-1 ${favoriteDesigns.includes(design.id) ? "fill-current" : ""}`} />
                    Favorit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderProject = () => {
    if (projectView === "create-fashion") return (
      <div className="space-y-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" onClick={() => setProjectView("main")}>
              <ChevronLeft className="w-4 h-4 mr-2" />Kembali ke Proyek
            </Button>
            <h2 className="text-xl font-bold font-serif text-foreground">Buat Busana Anda</h2>
            {createStep === "complete" ? (
              <Button variant="outline" onClick={handleChatWithTailor}>
                <MessageCircle className="w-4 h-4 mr-2" />Obrolan dengan Penjahit
              </Button>
            ) : (
              <div />
            )}
          </div>
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-8">
            {[
              { step: "design", label: "Desain" },
              { step: "fabric", label: "Pilih Kain" },
              { step: "tailor", label: "Pilih Penjahit" },
              { step: "payment", label: "Pembayaran" },
              { step: "complete", label: "Selesai" }
            ].map((item, i) => (
              <div key={item.step} className="flex items-center">
                <div
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                    createStep === item.step
                      ? "bg-primary text-primary-foreground"
                      : i < ["design", "fabric", "tailor", "payment", "complete"].indexOf(createStep)
                      ? "bg-primary/20 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {i < ["design", "fabric", "tailor", "payment", "complete"].indexOf(createStep) ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    i + 1
                  )}
                </div>
                <span
                  className={`ml-2 text-xs md:text-sm hidden sm:inline ${
                    createStep === item.step
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </span>
                {i < 4 && <ChevronRight className="w-4 h-4 mx-2 text-muted-foreground" />}
              </div>
            ))}
          </div>
          
          {createStep === "design" && (
            <div className="space-y-8">
              {/* Upload Foto Referensi - DIUBAH */}
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-border">
                <div className="flex flex-col items-center text-center mb-8">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Upload className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Upload Foto Referensi</h3>
                  <p className="text-muted-foreground max-w-md">
                    Upload foto pakaian yang Anda inginkan sebagai referensi untuk penjahit
                  </p>
                </div>

                {/* Upload Area di Tengah */}
                <div className="max-w-2xl mx-auto">
                  <div 
                    onClick={handleSelectFile}
                    className="border-2 border-dashed border-border rounded-2xl p-12 text-center hover:border-primary/50 transition-all cursor-pointer bg-background/50 hover:bg-background"
                  >
                    {/* Status Inspirasi yang Dipilih */}
                    {selectedInspiration && (
                      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <CheckCircle className="w-4 h-4 text-primary" />
                              <span className="font-medium text-foreground">Inspirasi Terpilih</span>
                            </div>
                            <p className="text-sm text-foreground font-semibold">{selectedInspiration.name}</p>
                            <p className="text-xs text-muted-foreground">{selectedInspiration.style} • {selectedInspiration.mood}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedInspiration(null)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Petunjuk Alternatif */}
                    <p className="text-sm text-muted-foreground text-center mt-4">
                      Atau pilih inspirasi dari rekomendasi di bawah
                    </p>
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      {isUploading ? (
                        <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                      ) : uploadedFiles.length > 0 ? (
                        <CheckCircle className="w-12 h-12 text-primary" />
                      ) : (
                        <ArrowUp className="w-12 h-12 text-primary" />
                      )}
                    </div>
                    
                    {isUploading ? (
                      <>
                        <p className="font-medium text-foreground mb-2">Mengupload foto...</p>
                        <p className="text-sm text-muted-foreground">Harap tunggu sebentar</p>
                      </>
                    ) : uploadedFiles.length > 0 ? (
                      <>
                        <p className="font-medium text-foreground mb-2">{uploadedFiles.length} foto berhasil diupload!</p>
                        <p className="text-sm text-muted-foreground mb-4">Klik untuk menambah foto lagi</p>
                      </>
                    ) : (
                      <>
                        <p className="font-medium text-foreground mb-2">Drag & drop gambar di sini</p>
                        <p className="text-sm text-muted-foreground mb-4">atau klik untuk memilih file</p>
                      </>
                    )}
                    
                    <Button 
                      variant="outline" 
                      size="lg" 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectFile();
                      }}
                      className="mt-4"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {uploadedFiles.length > 0 ? "Tambah Foto Lain" : "Pilih File"}
                    </Button>
                    
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      multiple
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                    />
                    
                    <p className="text-xs text-muted-foreground mt-6">
                      Format: JPG, PNG, WEBP • Maks: 5MB per file
                    </p>
                  </div>

                  {/* Tampilkan file yang sudah diupload */}
                  {uploadedFiles.length > 0 && (
                    <div className="mt-8">
                      <h4 className="font-medium text-foreground mb-4">Foto Referensi ({uploadedFiles.length})</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {uploadedFiles.map((file, index) => (
                          <div key={index} className="relative group">
                            <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 border border-border">
                              <img 
                                src={URL.createObjectURL(file)} 
                                alt={`Referensi ${index + 1}`} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <button
                              onClick={() => handleRemoveFile(index)}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-3 h-3" />
                            </button>
                            <p className="text-xs text-muted-foreground mt-2 truncate">
                              {file.name}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Deskripsi Tambahan */}
                  <div className="mt-8">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Deskripsi Tambahan
                    </label>
                    <textarea
                      placeholder="Tambahkan detail seperti: warna favorit, preferensi bahan, detail khusus yang diinginkan..."
                      className="w-full h-32 px-4 py-3 bg-background border border-border rounded-lg resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Rekomendasi Berdasarkan Gaya */}
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Rekomendasi Berdasarkan Gaya</h3>
                    <p className="text-sm text-muted-foreground">
                      Pilih gaya yang cocok dengan preferensi Anda
                    </p>
                  </div>
                </div>

                {/* Filter Gaya */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    "Semua",
                    "Minimalis",
                    "Klasik",
                    "Trendi",
                    "Sporty",
                    "Formal",
                    "Kasual",
                    "Elegan",
                    "Streetwear",
                  ].map((style) => (
                    <button
                      key={style}
                      className="px-3 py-1.5 text-sm rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
                    >
                      {style}
                    </button>
                  ))}
                </div>

                {/* Card Rekomendasi */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[
                    {
                      id: 1,
                      name: "Blazer Formal",
                      style: "Formal",
                      mood: "Profesional",
                      description: "Blazer tailored dengan potongan modern",
                      image: d11,
                    },
                    {
                      id: 2,
                      name: "Summer Dress",
                      style: "Summer",
                      mood: "Romantis",
                      description: "Dress flowy dengan motif floral",
                      image: d7,
                    },
                    {
                      id: 3,
                      name: "Set Sporty",
                      style: "Sporty",
                      mood: "Aktif",
                      description: "Set olahraga dengan bahan breathable",
                      image: d6,
                    },
                    {
                      id: 4,
                      name: "Cargo Pants",
                      style: "Streetwear",
                      mood: "Urban",
                      description: "Cargo pants dengan banyak kantong",
                      image: d4,
                    },
                    {
                      id: 5,
                      name: "Gaun Malam",
                      style: "Elegan",
                      mood: "Mewah",
                      description: "Gaun panjang dengan detail payet",
                      image: d12,
                    },
                    {
                      id: 6,
                      name: "Kemeja Linen",
                      style: "Kasual",
                      mood: "Santai",
                      description: "Kemeja linen untuk sehari-hari",
                      image: d8,
                    },
                    {
                      id: 7,
                      name: "T-shirt Basic",
                      style: "Summer",
                      mood: "Sederhana",
                      description: "T-shirt katun dengan potongan nyaman",
                      image: d1,
                    },
                    {
                      id: 8,
                      name: "Dress Shirt",
                      style: "Evening",
                      mood: "Chic",
                      description: "Dress shirt dengan detail pinggang unik",
                      image: d9,
                    },
                  ].map((design) => (
                      <div
                        key={design.id}
                        className={`bg-card rounded-xl border overflow-hidden hover:border-primary/50 transition-all group cursor-pointer ${
                          selectedInspiration?.id === design.id 
                            ? "border-primary shadow-lg border-2" 
                            : "border-border"
                        }`}
                        onClick={() => {
                          handleSelectInspiration(design);
                        }}
                      >
                      <div className="aspect-square overflow-hidden bg-muted">
                        <img 
                          src={design.image} 
                          alt={design.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-foreground text-sm">
                            {design.name}
                          </h4>
                          <button
                            className="text-muted-foreground hover:text-primary"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddDesignToFavorite(design.id);
                            }}
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                favoriteDesigns.includes(design.id)
                                  ? "fill-primary text-primary"
                                  : ""
                              }`}
                            />
                          </button>
                        </div>
                        <div className="flex gap-1 mb-2">
                          <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                            {design.style}
                          </span>
                          <span className="text-xs px-2 py-0.5 bg-secondary/10 text-secondary-foreground rounded-full">
                            {design.mood}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {design.description}
                        </p>
                        <Button
                          size="sm"
                          variant={selectedInspiration?.id === design.id ? "default" : "outline"}
                          className="w-full mt-3"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectInspiration(design);
                          }}
                        >
                          {selectedInspiration?.id === design.id ? (
                            <>
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Terpilih
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4 mr-1" />
                              Gunakan sebagai Inspirasi
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {createStep === "fabric" && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Pilih Kain Anda</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex-1 min-w-[200px] relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Cari kain..."
                    value={fabricSearch}
                    onChange={(e) => setFabricSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {fabricColors.slice(0, 4).map((color) => (
                    <button
                      key={color}
                      onClick={() =>
                        setSelectedColors((prev) =>
                          prev.includes(color)
                            ? prev.filter((c) => c !== color)
                            : [...prev, color]
                        )
                      }
                      className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                        selectedColors.includes(color)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:border-primary"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {filteredFabrics.map((f) => (
                  <div
                    key={f.id}
                    onClick={() => {
                      if (selectedFabrics.includes(f.id)) {
                        setSelectedFabrics((prev) =>
                          prev.filter((id) => id !== f.id)
                        );
                      } else {
                        setSelectedFabrics((prev) => [...prev, f.id]);
                      }
                      setSelectedFabric(f.id);
                    }}
                    className={`bg-background rounded-xl border-2 p-4 cursor-pointer transition-all ${
                      selectedFabrics.includes(f.id) || selectedFabric === f.id
                        ? "border-primary shadow-lg"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="aspect-square rounded-lg overflow-hidden mb-3">
                      <img
                        src={f.image}
                        alt={f.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="font-medium text-foreground text-sm">
                      {f.name}
                    </h4>
                    <p className="text-xs text-muted-foreground">{f.color}</p>
                    <p className="text-primary font-bold mt-2 text-sm">
                      {f.price}/m
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {createStep === "tailor" && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Pilih Penjahit Anda
              </h3>
              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Cari penjahit..."
                    value={tailorSearch}
                    onChange={(e) => setTailorSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTailors.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTailor(t.id)}
                    className={`bg-background rounded-xl border-2 p-4 cursor-pointer transition-all flex gap-4 ${
                      selectedTailor === t.id
                        ? "border-primary shadow-lg"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground">{t.name}</h4>
                        {favoriteTailors.includes(t.id) && (
                          <Heart className="w-4 h-4 text-primary fill-primary" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t.specialty}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-sm text-primary font-medium">
                          ⭐ {t.rating}
                        </span>
                      </div>
                      <p className="text-foreground font-semibold mt-1 text-sm">
                        {t.price}/project
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {createStep === "payment" && (
            <div className="py-8 max-w-md mx-auto">
              <h3 className="text-xl font-bold text-foreground mb-6 text-center">
                Ringkasan Pesanan
              </h3>
              <div className="bg-background rounded-xl border border-border p-6 space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Biaya Kain</span>
                  <span className="text-foreground font-medium">
                    Rp {calculateTotal().fabric.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Biaya Penjahit</span>
                  <span className="text-foreground font-medium">
                    Rp {calculateTotal().tailor.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Biaya Layanan</span>
                  <span className="text-foreground font-medium">
                    Rp {calculateTotal().service.toLocaleString()}
                  </span>
                </div>
                <div className="border-t border-border pt-4 flex justify-between">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="font-bold text-primary text-xl">
                    Rp {calculateTotal().total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-6 bg-background rounded-xl border border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <QrCode className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold text-foreground">
                    Bayar dengan QRIS
                  </h4>
                </div>
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center max-w-[200px] mx-auto">
                  <div className="text-center">
                    <QrCode className="w-24 h-24 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground mt-2">
                      Pindai untuk Membayar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {createStep === "complete" && (
            <div className="py-8 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Pesanan Selesai!
              </h3>
              <p className="text-muted-foreground mb-6">
                Silakan hubungi penjahit untuk diskusi
              </p>
              <Button size="lg" onClick={handleChatWithTailor}>
                <MessageCircle className="w-4 h-4 mr-2" />
                Obrolan dengan Penjahit
              </Button>
            </div>
          )}

          {/* Tombol Navigasi - DIUBAH: Hanya 1 tombol */}
          {createStep !== "complete" && (
            <div className="flex justify-between mt-8">
              {createStep !== "design" && (
                <Button
                  variant="outline"
                  onClick={handlePrevStep}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Kembali
                </Button>
              )}
              
              {/* Spacer untuk tombol "Kembali" ketika tidak ditampilkan */}
              {createStep === "design" && <div />}
              
              <Button
                  onClick={handleNextStep}
                  disabled={
                    (createStep === "design" && uploadedFiles.length === 0 && !selectedInspiration) ||
                    (createStep === "fabric" &&
                      selectedFabrics.length === 0 &&
                      !selectedFabric) ||
                    (createStep === "tailor" && !selectedTailor)
                  }
                >
                {createStep === "payment" ? (
                  <>
                    Bayar Sekarang <ChevronRight className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  <>
                    Berikutnya <ChevronRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    );
    
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-serif text-foreground">Proyek</h2>
        <div className="bg-card rounded-xl border border-border p-8 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">
            Mulai Proyek Fashion Anda
          </h3>
          <p className="text-muted-foreground mb-6">
            Buat fashion kustom dari awal
          </p>
          <Button size="lg" onClick={handleStartCreate}>
            Buat Busana <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    );
  };

  const renderChat = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold font-serif text-foreground">Chat</h2>
      
      {!selectedChatContact ? (
        <div className="bg-card rounded-xl border border-border divide-y divide-border">
          {chatContacts.map((chat) => (
            <div key={chat.id} onClick={() => setSelectedChatContact(chat)} className="p-4 flex items-center justify-between hover:bg-accent/50 cursor-pointer transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">{chat.name.charAt(0)}</div>
                <div>
                  <p className="font-medium text-foreground">{chat.name}</p>
                  <p className="text-sm text-muted-foreground">{chat.lastMessage}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">{chat.time}</p>
                {chat.unread && <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2" />}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border h-[500px] flex flex-col">
          <div className="p-4 border-b border-border flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setSelectedChatContact(null)}><ChevronLeft className="w-4 h-4" /></Button>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">{selectedChatContact.name.charAt(0)}</div>
            <div><h3 className="font-medium text-foreground">{selectedChatContact.name}</h3><p className="text-xs text-muted-foreground">Online</p></div>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {(chatMessages[selectedChatContact.id] || []).map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${msg.sender === "user" ? "bg-primary text-primary-foreground rounded-br-md" : "bg-muted text-foreground rounded-bl-md"}`}>
                  <p className="text-sm">{msg.message}</p>
                  <p className={`text-xs mt-1 ${msg.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{msg.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input type="text" value={chatMessage} onChange={(e) => setChatMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Ketik pesan..." className="flex-1 px-4 py-2 bg-background border border-border rounded-full text-sm" />
              <Button size="icon" className="rounded-full" onClick={handleSendMessage}><MessageCircle className="w-4 h-4" /></Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-serif text-foreground">Profile</h2>
        <Button variant="outline" onClick={handleLogout} className="text-destructive hover:bg-destructive/10"><LogOut className="w-4 h-4 mr-2" />Logout</Button>
      </div>
      <div className="flex gap-2 border-b border-border">
        <button onClick={() => setProfileTab("profile")} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${profileTab === "profile" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>Profile</button>
        <button onClick={() => setProfileTab("history")} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${profileTab === "history" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>History</button>
      </div>
      
      {profileTab === "profile" ? (
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-4xl font-bold text-primary-foreground">{userProfile.name.charAt(0)}</div>
            <div><h3 className="text-xl font-bold text-foreground">{userProfile.name}</h3><p className="text-primary">Fashion Enthusiast</p></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className="block text-sm font-medium text-muted-foreground mb-2">Full Name</label><input type="text" value={userProfile.name} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
            <div><label className="block text-sm font-medium text-muted-foreground mb-2">Email</label><input type="email" value={userProfile.email} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
            <div><label className="block text-sm font-medium text-muted-foreground mb-2">Phone Number</label><input type="tel" value={userProfile.phone} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
            <div><label className="block text-sm font-medium text-muted-foreground mb-2">Gender</label><input type="text" value={userProfile.gender || ""} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
          </div>
          <div className="mt-6"><Button variant="default" onClick={() => setEditProfileOpen(true)}>Edit Profile</Button></div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card rounded-xl border border-border p-4 text-center"><p className="text-3xl font-bold text-primary">12</p><p className="text-sm text-muted-foreground">Total Designs</p></div>
            <div className="bg-card rounded-xl border border-border p-4 text-center"><p className="text-3xl font-bold text-primary">{favoriteDesigns.length}</p><p className="text-sm text-muted-foreground">Favorite Designs</p></div>
            <div className="bg-card rounded-xl border border-border p-4 text-center"><p className="text-3xl font-bold text-primary">{favoriteTailors.length}</p><p className="text-sm text-muted-foreground">Favorite Tailors</p></div>
            <div className="bg-card rounded-xl border border-border p-4 text-center"><p className="text-3xl font-bold text-primary">8</p><p className="text-sm text-muted-foreground">Completed Orders</p></div>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Heart className="w-5 h-5 text-primary" />Favorite Tailors</h3>
            {favoriteTailors.length === 0 ? <p className="text-muted-foreground text-sm">No favorite tailors yet</p> : (
              <div className="space-y-4">
                {tailors.filter(t => favoriteTailors.includes(t.id)).map((tailor) => (
                  <div key={tailor.id} className="flex items-center justify-between pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden"><img src={tailor.image} alt={tailor.name} className="w-full h-full object-cover" /></div>
                      <div><p className="font-medium text-foreground">{tailor.name}</p><p className="text-sm text-muted-foreground">{tailor.specialty}</p></div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => handleAddTailorToFavorite(tailor.id)}><Heart className="w-4 h-4 fill-primary text-primary" /></Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" />Favorite Designs</h3>
            {favoriteDesigns.length === 0 ? <p className="text-muted-foreground text-sm">No favorite designs yet</p> : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {recommendedDesigns.filter(d => favoriteDesigns.includes(d.id)).map((design) => (
                  <div key={design.id} className="bg-background rounded-xl border border-border overflow-hidden">
                    <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"><Sparkles className="w-8 h-8 text-primary" /></div>
                    <div className="p-3"><p className="font-medium text-foreground text-sm">{design.name}</p><p className="text-xs text-muted-foreground">{design.style}</p></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <EditProfileDialog open={editProfileOpen} onOpenChange={setEditProfileOpen} profileData={userProfile} onSave={handleProfileSave} userType="user" />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Scissors className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold font-serif text-foreground">StyleSync</span>
            </div>
            <div className="flex items-center gap-1">
              {navItems.map((item) => (
                <button key={item.id} onClick={() => { setActiveTab(item.id); setExploreView("main"); setProjectView("main"); }} className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${activeTab === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`}>
                  <item.icon className="w-4 h-4" />
                  <span className="hidden md:inline text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === "home" && renderHome()}
        {activeTab === "explore" && renderExplore()}
        {activeTab === "project" && renderProject()}
        {activeTab === "chat" && renderChat()}
        {activeTab === "profile" && renderProfile()}
      </main>

      <TailorProfileDialog tailor={selectedTailorProfile} open={profileDialogOpen} onOpenChange={setProfileDialogOpen} onChatClick={handleProfileChatClick} />
      <FabricProfileDialog fabric={selectedFabricProfile} open={fabricDialogOpen} onOpenChange={setFabricDialogOpen} />
      <DesignProfileDialog design={selectedDesignProfile} open={designDialogOpen} onOpenChange={setDesignDialogOpen} onAddToFavorite={(design) => handleAddDesignToFavorite(design.id)} isFavorite={selectedDesignProfile ? favoriteDesigns.includes(selectedDesignProfile.id) : false} />
    </div>
  );
};

export default UserDashboard;