import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  User, Package, DollarSign, Store, LogOut, Menu, X,
  Plus, Clock, CheckCircle, Truck, AlertCircle, RefreshCcw, Edit,
  TrendingUp, TrendingDown, BarChart3, Calendar, Filter, Upload, Image as ImageIcon,
  Search, Download, Eye, Trash2, ChevronLeft, MessageCircle, Bell, Volume2,
  Scissors, Activity
} from "lucide-react";
import f1 from "@/assets/fabrics/f1.jpg";
import f2 from "@/assets/fabrics/f2.jpg";
import f3 from "@/assets/fabrics/f3.jpg";
import f4 from "@/assets/fabrics/f4.jpg";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Tab = "products" | "orders" | "finance" | "profile";
type OrderFilter = "all" | "received" | "pending" | "shipped" | "completed" | "returns";
type OrderStatus = "diterima" | "menunggu" | "dikirim" | "selesai" | "dikembalikan";

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  stock: number;
  image: string;
  rawPrice: number;
}

interface Order {
  id: string;
  customer: string;
  item: string;
  status: OrderStatus;
  price: string;
  date: string;
  amount: number;
  productId: number;
  quantity: number;
  productName: string;
}

// Data keuangan statis dengan nilai berbeda setiap bulan
const financeData: Record<string, { total: number; months: Record<string, number> }> = {
  "2025": {
    total: 89500000,
    months: {
      Januari: 7100000,
      Februari: 6800000,
      Maret: 7200000,
      April: 6700000,
      Mei: 7000000,
      Juni: 6500000,
      Juli: 7100000,
      Agustus: 6900000,
      September: 7200000,
      Oktober: 6800000,
      November: 7500000,
      Desember: 8330000
    }
  },
  "2024": {
    total: 78500000,
    months: {
      Januari: 6500000,
      Februari: 6300000,
      Maret: 6600000,
      April: 6200000,
      Mei: 6500000,
      Juni: 6100000,
      Juli: 6400000,
      Agustus: 6300000,
      September: 6500000,
      Oktober: 6200000,
      November: 6800000,
      Desember: 7300000
    }
  },
  "2023": {
    total: 68500000,
    months: {
      Januari: 5800000,
      Februari: 5600000,
      Maret: 5900000,
      April: 5500000,
      Mei: 5800000,
      Juni: 5400000,
      Juli: 5700000,
      Agustus: 5600000,
      September: 5900000,
      Oktober: 5500000,
      November: 6000000,
      Desember: 6500000
    }
  }
};

// Opsi bulan dalam bahasa Indonesia
const bulanOptions = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

// Helper function untuk format Rupiah
const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};

// Komponen AddProductDialog
interface AddProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: { name: string; category: string; price: number; stock: number; imageFile?: File }) => void;
  editProduct: { id: number; name: string; category: string; price: number; stock: number } | null;
}

const AddProductDialog = ({ open, onOpenChange, onSave, editProduct }: AddProductDialogProps) => {
  const [name, setName] = useState(editProduct?.name || "");
  const [category, setCategory] = useState(editProduct?.category || "");
  const [price, setPrice] = useState(editProduct?.price.toString() || "");
  const [stock, setStock] = useState(editProduct?.stock.toString() || "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      category,
      price: parseInt(price) || 0,
      stock: parseInt(stock) || 0,
      imageFile: imageFile || undefined
    });
    resetForm();
  };

  const resetForm = () => {
    setName("");
    setCategory("");
    setPrice("");
    setStock("");
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{editProduct ? "Edit Produk" : "Tambah Produk Baru"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Produk</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama produk"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Kategori</Label>
            <Input
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Kategori produk"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Harga per Meter (Rp)</Label>
              <Input
                id="price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Harga"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock">Stok (meter)</Label>
              <Input
                id="stock"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="Stok"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Gambar Produk</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              ref={fileInputRef}
            />
            {imagePreview && (
              <div className="mt-2">
                <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-lg" />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit">
              {editProduct ? "Update Produk" : "Tambah Produk"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Komponen OrderViewDialog
interface OrderViewDialogProps {
  order: Order | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "seller" | "tailor";
  productImage: string;
  productName: string;
}

const OrderViewDialog = ({ order, open, onOpenChange, type, productImage, productName }: OrderViewDialogProps) => {
  if (!order) return null;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "diterima": return <Clock className="w-5 h-5" />;
      case "menunggu": return <AlertCircle className="w-5 h-5" />;
      case "dikirim": return <Truck className="w-5 h-5" />;
      case "selesai": return <CheckCircle className="w-5 h-5" />;
      case "dikembalikan": return <RefreshCcw className="w-5 h-5" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "diterima": return "bg-blue-100 text-blue-800";
      case "menunggu": return "bg-yellow-100 text-yellow-800";
      case "dikirim": return "bg-purple-100 text-purple-800";
      case "selesai": return "bg-green-100 text-green-800";
      case "dikembalikan": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Detail Pesanan
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Gambar Produk dan Info Utama */}
          <div className="bg-accent/50 rounded-lg p-4">
            <div className="flex items-start gap-4">
              <div className="w-32 h-32 rounded-lg overflow-hidden border border-border flex-shrink-0">
                <img 
                  src={productImage} 
                  alt={productName} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">{order.item}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">ID Pesanan</p>
                    <p className="font-medium">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Info Pelanggan dan Produk */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Info Pelanggan */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                <h4 className="font-semibold">Info Pelanggan</h4>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Nama</p>
                  <p className="font-medium">{order.customer}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tanggal Pesan</p>
                  <p className="font-medium">
                    {new Date(order.date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </p>
                </div>
                {type === "seller" && (
                  <div>
                    <p className="text-sm text-muted-foreground">Produk</p>
                    <p className="font-medium">{productName}</p>
                    <p className="text-sm text-muted-foreground">
                      Quantity: {order.quantity || 1}m
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Detail Harga */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-primary" />
                <h4 className="font-semibold">Rincian Harga</h4>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">{order.price}</span>
                </div>
                {order.quantity && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Quantity</span>
                    <span>{order.quantity}m</span>
                  </div>
                )}
                <div className="border-t pt-3">
                  <div className="flex justify-between items-center font-bold">
                    <span>Total</span>
                    <span className="text-primary text-lg">{order.price}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              <h4 className="font-semibold">Status Pesanan</h4>
            </div>
            <div className="space-y-2">
              <div className={`flex items-center gap-3 p-3 rounded-lg ${getStatusColor(order.status)}`}>
                {getStatusIcon(order.status)}
                <div>
                  <p className="font-medium">
                    Pesanan {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </p>
                  <p className="text-sm opacity-80">
                    {order.status === "diterima" && "Pesanan telah diterima dan sedang diproses"}
                    {order.status === "menunggu" && "Pesanan menunggu konfirmasi"}
                    {order.status === "dikirim" && "Pesanan sedang dalam pengiriman"}
                    {order.status === "selesai" && "Pesanan telah selesai dan diterima pelanggan"}
                    {order.status === "dikembalikan" && "Pesanan dikembalikan oleh pelanggan"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Tutup
            </Button>
            {order.status === "diterima" && (
              <Button variant="default">
                Proses Pesanan
              </Button>
            )}
            {order.status === "menunggu" && (
              <Button variant="default">
                Konfirmasi Pesanan
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Komponen EditProfileDialog
interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profileData: any;
  onSave: (data: any) => void;
  userType: string;
}

const EditProfileDialog = ({ open, onOpenChange, profileData, onSave, userType }: EditProfileDialogProps) => {
  const [formData, setFormData] = useState(profileData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Profil</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="storeName">Nama Toko</Label>
            <Input
              id="storeName"
              value={formData.storeName}
              onChange={(e) => setFormData({...formData, storeName: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Nomor Telepon</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="experience">Pengalaman</Label>
            <Input
              id="experience"
              value={formData.experience}
              onChange={(e) => setFormData({...formData, experience: e.target.value})}
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit">
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Komponen utama SellerDashboard
const SellerDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("products");
  const [orderFilter, setOrderFilter] = useState<OrderFilter>("all");
  const [financeYear, setFinanceYear] = useState("2025");
  const [financeMonth, setFinanceMonth] = useState("Desember");
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadedImages, setUploadedImages] = useState<Record<number, string>>({
    1: f1, 2: f2, 3: f3, 4: f4
  });

  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Premium Silk Blend", category: "Formal", price: "Rp 450,000/m", stock: 50, image: f1, rawPrice: 450000 },
    { id: 2, name: "Italian Cotton", category: "Kasual", price: "Rp 320,000/m", stock: 75, image: f2, rawPrice: 320000 },
    { id: 3, name: "Linen Collection", category: "Musim Panas", price: "Rp 280,000/m", stock: 30, image: f3, rawPrice: 280000 },
    { id: 4, name: "Wool Blend", category: "Musim Dingin", price: "Rp 520,000/m", stock: 25, image: f4, rawPrice: 520000 },
  ]);

  // Data pesanan dengan productId yang sesuai
  const [orders, setOrders] = useState<Order[]>([
    { 
      id: "ORD-F001", 
      customer: "Ahmad Sulaiman", 
      item: "Premium Silk Blend (5m)", 
      status: "diterima", 
      price: "Rp 2,250,000", 
      date: "2025-12-06", 
      amount: 2250000,
      productId: 1,
      quantity: 5,
      productName: "Premium Silk Blend"
    },
    { 
      id: "ORD-F002", 
      customer: "Siti Rahayu", 
      item: "Italian Cotton (3m)", 
      status: "dikirim", 
      price: "Rp 960,000", 
      date: "2025-12-05", 
      amount: 960000,
      productId: 2,
      quantity: 3,
      productName: "Italian Cotton"
    },
    { 
      id: "ORD-F003", 
      customer: "Budi Hartono", 
      item: "Linen Collection (4m)", 
      status: "selesai", 
      price: "Rp 1,120,000", 
      date: "2025-12-03", 
      amount: 1120000,
      productId: 3,
      quantity: 4,
      productName: "Linen Collection"
    },
    { 
      id: "ORD-F004", 
      customer: "Dewi Anggraini", 
      item: "Wool Blend (2m)", 
      status: "selesai", 
      price: "Rp 1,040,000", 
      date: "2025-11-28", 
      amount: 1040000,
      productId: 4,
      quantity: 2,
      productName: "Wool Blend"
    },
    { 
      id: "ORD-F005", 
      customer: "Rudi Setiawan", 
      item: "Premium Silk Blend (3m)", 
      status: "menunggu", 
      price: "Rp 1,350,000", 
      date: "2025-12-07", 
      amount: 1350000,
      productId: 1,
      quantity: 3,
      productName: "Premium Silk Blend"
    },
    { 
      id: "ORD-F006", 
      customer: "Anita Wulandari", 
      item: "Italian Cotton (4m)", 
      status: "dikembalikan", 
      price: "Rp 1,280,000", 
      date: "2025-12-01", 
      amount: 1280000,
      productId: 2,
      quantity: 4,
      productName: "Italian Cotton"
    },
  ]);

  // Fungsi untuk mendapatkan gambar produk berdasarkan productId
  const getProductImage = (productId: number) => {
    const product = products.find(p => p.id === productId);
    return product?.image || uploadedImages[productId] || f1;
  };

  // Filter orders berdasarkan status
  const allFilteredOrders = orderFilter === "all" 
    ? orders 
    : orders.filter(order => {
        if (orderFilter === "received") return order.status === "diterima";
        if (orderFilter === "pending") return order.status === "menunggu";
        if (orderFilter === "shipped") return order.status === "dikirim";
        if (orderFilter === "completed") return order.status === "selesai";
        if (orderFilter === "returns") return order.status === "dikembalikan";
        return true;
      });

  // Filter orders berdasarkan search query
  const filteredOrders = searchQuery 
    ? allFilteredOrders.filter(order => 
        order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.productName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allFilteredOrders;

  // Filter orders untuk keuangan (hanya yang selesai)
  const financeOrders = orders.filter(order => 
    order.status === "selesai" && 
    new Date(order.date).getFullYear().toString() === financeYear
  );

  // Total penjualan bulan ini untuk keuangan
  const monthlySalesTotal = financeOrders
    .filter(order => bulanOptions[new Date(order.date).getMonth()] === financeMonth)
    .reduce((total, order) => total + order.amount, 0);

  // Fungsi untuk mendapatkan data bulan sebelumnya
  const getPreviousMonthData = () => {
    const currentMonthIndex = bulanOptions.indexOf(financeMonth);
    const prevMonthIndex = currentMonthIndex > 0 ? currentMonthIndex - 1 : 11;
    const prevMonth = bulanOptions[prevMonthIndex];
    const prevYear = currentMonthIndex === 0 ? (parseInt(financeYear) - 1).toString() : financeYear;
    
    const prevYearData = financeData[prevYear];
    const prevIncome = prevYearData?.months[prevMonth] || 0;
    
    return {
      month: prevMonth,
      year: prevYear,
      income: prevIncome
    };
  };

  // Fungsi untuk mendapatkan persentase kenaikan/penurunan
  const getGrowthPercentage = () => {
    const currentYearData = financeData[financeYear];
    const currentIncome = currentYearData?.months[financeMonth] || 0;
    const prevData = getPreviousMonthData();
    const prevIncome = prevData.income;
    
    if (prevIncome === 0) return "0";
    const percentage = ((currentIncome - prevIncome) / prevIncome) * 100;
    return percentage.toFixed(1);
  };

  const growthPercentage = getGrowthPercentage();
  const prevMonthData = getPreviousMonthData();
  const currentYearData = financeData[financeYear];

  const menuItems = [
    { icon: Store, label: "Produk", tab: "products" as Tab },
    { icon: Package, label: "Pesanan", tab: "orders" as Tab },
    { icon: DollarSign, label: "Keuangan Saya", tab: "finance" as Tab },
    { icon: User, label: "Profil", tab: "profile" as Tab },
  ];

  const orderFilters = [
    { key: "all" as OrderFilter, label: "Semua" },
    { key: "received" as OrderFilter, label: "Diterima" },
    { key: "pending" as OrderFilter, label: "Menunggu" },
    { key: "shipped" as OrderFilter, label: "Dikirim" },
    { key: "completed" as OrderFilter, label: "Selesai" },
    { key: "returns" as OrderFilter, label: "Dikembalikan" },
  ];

  const handleLogout = () => navigate("/");

  // Fungsi untuk handle upload gambar produk
  const handleImageUpload = (productId: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    if (!file.type.includes("image")) {
      toast({ 
        title: "Error", 
        description: "Hanya file gambar yang diizinkan (PNG, JPG, JPEG)",
        variant: "destructive"
      });
      return;
    }
    
    const imageUrl = URL.createObjectURL(file);
    
    setUploadedImages(prev => ({
      ...prev,
      [productId]: imageUrl
    }));
    
    setProducts(prev => prev.map(p => 
      p.id === productId ? { ...p, image: imageUrl } : p
    ));
    
    toast({ 
      title: "Gambar Berhasil Diupload!", 
      description: `Gambar untuk ${products.find(p => p.id === productId)?.name} telah diperbarui`
    });
    
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Fungsi handleAddProduct
  const handleAddProduct = (data: { 
    name: string; 
    category: string; 
    price: number;
    stock: number;
    imageFile?: File;
  }) => {
    if (editProduct) {
      const updatedProducts = products.map(p => {
        if (p.id === editProduct.id) {
          let newImage = p.image;
          if (data.imageFile) {
            newImage = URL.createObjectURL(data.imageFile);
            setUploadedImages(prev => ({
              ...prev,
              [p.id]: newImage
            }));
          }
          
          return { 
            ...p, 
            name: data.name, 
            category: data.category, 
            price: `Rp ${data.price.toLocaleString()}/m`,
            rawPrice: data.price,
            stock: data.stock,
            image: newImage
          };
        }
        return p;
      });
      
      setProducts(updatedProducts);
      toast({ title: "Produk Telah Diperbarui!" });
    } else {
      const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
      let imageUrl = f1;
      
      if (data.imageFile) {
        imageUrl = URL.createObjectURL(data.imageFile);
        setUploadedImages(prev => ({
          ...prev,
          [newId]: imageUrl
        }));
      }
      
      const newProduct: Product = { 
        id: newId, 
        name: data.name, 
        category: data.category, 
        price: `Rp ${data.price.toLocaleString()}/m`,
        rawPrice: data.price,
        stock: data.stock, 
        image: imageUrl
      };
      
      setProducts(prev => [...prev, newProduct]);
      
      // Otomatis tambahkan pesanan dummy untuk produk baru
      const newOrderId = `ORD-F${(orders.length + 1).toString().padStart(3, '0')}`;
      const newOrder: Order = {
        id: newOrderId,
        customer: "Pelanggan Baru",
        item: `${data.name} (2m)`,
        status: "diterima",
        price: `Rp ${(data.price * 2).toLocaleString()}`,
        date: new Date().toISOString().split('T')[0],
        amount: data.price * 2,
        productId: newId,
        quantity: 2,
        productName: data.name
      };
      
      setOrders(prev => [...prev, newOrder]);
      
      toast({ 
        title: "Produk Telah Ditambahkan!", 
        description: "Pesanan dummy telah dibuat untuk produk baru"
      });
    }
    setEditProduct(null);
    setAddProductOpen(false);
  };

  const handleEditProduct = (product: Product) => {
    setEditProduct(product);
    setAddProductOpen(true);
  };

  const handleDeleteProduct = (productId: number) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
      setProducts(prev => prev.filter(p => p.id !== productId));
      toast({ title: "Produk Berhasil Dihapus!" });
    }
  };

  const handleProfileSave = (data: typeof sellerProfile) => {
    setSellerProfile(data);
    toast({ title: "Profile Telah Terupdate!" });
  };

  const [sellerProfile, setSellerProfile] = useState({
    name: "PT. Fabrics House Indonesia",
    storeName: "Fabric House Indonesia",
    email: "sales@fabrichouse.id",
    phone: "+62 812 9876 5432",
    experience: "5 Tahun",
  });

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case "diterima": return <Clock className="w-4 h-4" />;
      case "menunggu": return <AlertCircle className="w-4 h-4" />;
      case "dikirim": return <Truck className="w-4 h-4" />;
      case "selesai": return <CheckCircle className="w-4 h-4" />;
      case "dikembalikan": return <RefreshCcw className="w-4 h-4" />;
      default: return null;
    }
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case "diterima": return "bg-blue-100 text-blue-800";
      case "menunggu": return "bg-yellow-100 text-yellow-800";
      case "dikirim": return "bg-purple-100 text-purple-800";
      case "selesai": return "bg-green-100 text-green-800";
      case "dikembalikan": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  // Dapatkan bulan dengan penjualan tertinggi
  const getBestMonth = () => {
    if (!currentYearData) return { month: "", income: 0 };
    
    const months = currentYearData.months;
    let bestMonth = "";
    let highestIncome = 0;
    
    Object.entries(months).forEach(([month, income]) => {
      if (income > highestIncome) {
        highestIncome = income;
        bestMonth = month;
      }
    });
    
    return { month: bestMonth, income: highestIncome };
  };

  const bestMonth = getBestMonth();

  // Fungsi untuk ekspor data pesanan
  const handleExportOrders = () => {
    const csvContent = [
      ["ID Pesanan", "Pelanggan", "Produk", "Status", "Harga", "Tanggal", "Quantity"],
      ...orders.map(order => [
        order.id,
        order.customer,
        order.productName,
        order.status,
        order.price,
        order.date,
        order.quantity.toString()
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast({ title: "Data berhasil diekspor!" });
  };

  return (
    <div className="min-h-screen bg-background flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Store className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold font-serif text-foreground">Penjual Kain</span>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <button 
                key={item.label} 
                onClick={() => setActiveTab(item.tab)} 
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === item.tab ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-border">
            <button 
              onClick={handleLogout} 
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-40 bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)} 
                className="lg:hidden p-2 rounded-lg hover:bg-accent"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <h1 className="text-xl font-bold text-foreground">Dashboard Penjual Kain</h1>
            </div>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
              {sellerProfile.storeName.charAt(0)}
            </div>
          </div>
        </header>

        <main className="p-6">
          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold font-serif text-foreground">Produk</h2>
                <Button 
                  variant="default" 
                  onClick={() => { setEditProduct(null); setAddProductOpen(true); }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Produk
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="bg-card rounded-xl border border-border overflow-hidden group">
                    <div className="aspect-video overflow-hidden relative">
                      <img 
                        src={uploadedImages[product.id] || product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          id={`image-upload-${product.id}`}
                          onChange={(e) => handleImageUpload(product.id, e)}
                        />
                        <label
                          htmlFor={`image-upload-${product.id}`}
                          className="cursor-pointer bg-primary text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary/90 transition-colors"
                        >
                          <Upload className="w-4 h-4" />
                          Upload Gambar
                        </label>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-primary font-medium">{product.category}</p>
                      <h3 className="font-semibold text-foreground">{product.name}</h3>
                      <p className="text-primary font-bold mt-2">{product.price}</p>
                      <p className="text-sm text-muted-foreground">Stock: {product.stock}m</p>
                      <div className="flex gap-2 mt-4">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => handleEditProduct(product)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => handleDeleteProduct(product.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold font-serif text-foreground">Pesanan</h2>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleExportOrders}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Ekspor
                  </Button>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {orderFilters.map((filter) => (
                    <Button
                      key={filter.key}
                      variant={orderFilter === filter.key ? "default" : "outline"}
                      size="sm"
                      onClick={() => setOrderFilter(filter.key)}
                    >
                      {filter.label}
                    </Button>
                  ))}
                </div>
                
                <div className="relative w-full sm:w-auto">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Cari pesanan..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-card border border-border rounded-lg w-full sm:w-64"
                  />
                </div>
              </div>

              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-accent">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Gambar Produk</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">ID Pesanan</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Pelanggan</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Produk</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Harga</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Tanggal</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredOrders.map((order) => {
                        const productImage = getProductImage(order.productId);
                        
                        return (
                          <tr key={order.id} className="hover:bg-accent/50">
                            <td className="px-4 py-3">
                              <div className="w-16 h-16 rounded-lg overflow-hidden border border-border">
                                <img 
                                  src={productImage} 
                                  alt={order.productName} 
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm text-foreground font-medium">{order.id}</td>
                            <td className="px-4 py-3 text-sm text-foreground">{order.customer}</td>
                            <td className="px-4 py-3 text-sm text-foreground">
                              <div>
                                <p className="font-medium">{order.productName}</p>
                                <p className="text-xs text-muted-foreground">{order.quantity}m</p>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}
                              >
                                {getStatusIcon(order.status)}
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-sm text-primary font-medium">{order.price}</td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">
                              {new Date(order.date).toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                              })}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    setSelectedOrder(order);
                                    setOrderDialogOpen(true);
                                  }}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  
                  {filteredOrders.length === 0 && (
                    <div className="text-center py-12">
                      <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Tidak ada pesanan ditemukan</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "finance" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-2xl font-bold font-serif text-foreground">Keuangan Saya</h2>
                <div className="flex gap-2">
                  <select 
                    value={financeYear} 
                    onChange={(e) => setFinanceYear(e.target.value)} 
                    className="px-4 py-2 bg-card border border-border rounded-lg"
                  >
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                  </select>
                  <select 
                    value={financeMonth} 
                    onChange={(e) => setFinanceMonth(e.target.value)} 
                    className="px-4 py-2 bg-card border border-border rounded-lg"
                  >
                    {bulanOptions.map(month => (
                      <option key={month} value={month}>{month}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-primary rounded-xl p-6 text-primary-foreground">
                  <div className="flex items-center justify-between mb-4">
                    <DollarSign className="w-8 h-8" />
                    <span className="text-sm font-medium uppercase">Total Penjualan ({financeYear})</span>
                  </div>
                  <p className="text-3xl font-bold mb-2">{formatRupiah(currentYearData?.total || 0)}</p>
                  <p className="text-sm opacity-90">Semua penjualan tahun {financeYear}</p>
                </div>

                <div className="bg-card rounded-xl border border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <BarChart3 className="w-8 h-8 text-primary" />
                    <span className="text-sm font-medium text-muted-foreground">Penjualan ({financeMonth})</span>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-2">
                    {formatRupiah(currentYearData?.months[financeMonth] || 0)}
                  </p>
                  <div className="flex items-center gap-2">
                    {parseFloat(growthPercentage) >= 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm ${parseFloat(growthPercentage) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {growthPercentage}% dari {prevMonthData.month}
                    </span>
                  </div>
                </div>

                <div className="bg-card rounded-xl border border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Calendar className="w-8 h-8 text-primary" />
                    <span className="text-sm font-medium text-muted-foreground">Bulan Terbaik</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground mb-2">{bestMonth.month}</p>
                  <p className="text-sm text-muted-foreground">{formatRupiah(bestMonth.income)}</p>
                </div>
              </div>

              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Transaksi Terakhir ({financeMonth})</h3>
                <div className="space-y-4">
                  {financeOrders
                    .filter(order => bulanOptions[new Date(order.date).getMonth()] === financeMonth)
                    .slice(0, 5)
                    .map((order) => (
                      <div key={order.id} className="flex items-center justify-between pb-4 border-b border-border last:border-0">
                        <div>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden">
                              <img 
                                src={getProductImage(order.productId)} 
                                alt={order.productName} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{order.productName}</p>
                              <p className="text-sm text-muted-foreground">{order.customer} • {order.quantity}m</p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{order.price}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                  
                  {financeOrders.filter(order => bulanOptions[new Date(order.date).getMonth()] === financeMonth).length === 0 && (
                    <div className="text-center py-8">
                      <DollarSign className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Tidak ada transaksi di bulan {financeMonth}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold font-serif text-foreground">Profil</h2>
                <Button 
                  variant="outline" 
                  onClick={handleLogout} 
                  className="text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Keluar
                </Button>
              </div>
              
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-4xl font-bold text-primary-foreground">
                    {sellerProfile.storeName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{sellerProfile.storeName}</h3>
                    <p className="text-primary">Penjual Kain Premium</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-muted-foreground">⭐ Rating 4.8</span>
                      <span className="text-sm text-muted-foreground">• Pengalaman {sellerProfile.experience}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Nama Perusahaan</label>
                    <input 
                      type="text" 
                      value={sellerProfile.name} 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg" 
                      readOnly 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Nama Toko</label>
                    <input 
                      type="text" 
                      value={sellerProfile.storeName} 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg" 
                      readOnly 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Email</label>
                    <input 
                      type="email" 
                      value={sellerProfile.email} 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg" 
                      readOnly 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Nomor Telepon</label>
                    <input 
                      type="tel" 
                      value={sellerProfile.phone} 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg" 
                      readOnly 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Pengalaman</label>
                    <input 
                      type="text" 
                      value={sellerProfile.experience} 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg" 
                      readOnly 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Rating</label>
                    <input 
                      type="text" 
                      value="4.8/5" 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg" 
                      readOnly 
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <Button variant="default" onClick={() => setEditProfileOpen(true)}>
                    Ubah Profil
                  </Button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}
      
      <AddProductDialog 
        open={addProductOpen} 
        onOpenChange={(open) => { 
          setAddProductOpen(open); 
          if (!open) setEditProduct(null); 
        }} 
        onSave={handleAddProduct} 
        editProduct={editProduct ? {
          id: editProduct.id,
          name: editProduct.name,
          category: editProduct.category,
          price: editProduct.rawPrice || 0,
          stock: editProduct.stock
        } : null} 
      />
      
      <OrderViewDialog 
        order={selectedOrder} 
        open={orderDialogOpen} 
        onOpenChange={setOrderDialogOpen} 
        type="seller"
        productImage={selectedOrder ? getProductImage(selectedOrder.productId) : f1}
        productName={selectedOrder?.productName || ""}
      />
      
      <EditProfileDialog 
        open={editProfileOpen} 
        onOpenChange={setEditProfileOpen} 
        profileData={sellerProfile} 
        onSave={handleProfileSave} 
        userType="seller" 
      />
    </div>
  );
};

export default SellerDashboard;