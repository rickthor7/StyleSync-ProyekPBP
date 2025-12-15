import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  User, Package, DollarSign, Store, LogOut, Menu, X,
  Plus, Clock, CheckCircle, Truck, AlertCircle, RefreshCcw, Edit,
  TrendingUp, TrendingDown, BarChart3, Calendar, Filter
} from "lucide-react";
import f1 from "@/assets/fabrics/f1.jpg";
import f2 from "@/assets/fabrics/f2.jpg";
import f3 from "@/assets/fabrics/f3.jpg";
import f4 from "@/assets/fabrics/f4.jpg";
import AddProductDialog from "@/components/AddProductDialog";
import OrderViewDialog from "@/components/OrderViewDialog";
import EditProfileDialog from "@/components/EditProfileDialog";
import { useToast } from "@/hooks/use-toast";

type Tab = "products" | "orders" | "finance" | "profile";
type OrderFilter = "all" | "received" | "pending" | "shipped" | "completed" | "returns";

// Data keuangan statis dengan nilai berbeda setiap bulan
const financeData = {
  2025: {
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
  2024: {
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
  2023: {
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

// Helper function untuk mendapatkan nama bulan dari angka
const getMonthName = (monthNumber: number) => {
  return bulanOptions[monthNumber] || "Januari";
};

const SellerDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("products");
  const [orderFilter, setOrderFilter] = useState<OrderFilter>("all");
  const [financeYear, setFinanceYear] = useState("2025");
  const [financeMonth, setFinanceMonth] = useState("Desember");
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<typeof products[0] | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null);
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  const [products, setProducts] = useState([
    { id: 1, name: "Premium Silk Blend", category: "Formal", price: "Rp 450,000/m", stock: 50, image: f1 },
    { id: 2, name: "Italian Cotton", category: "Kasual", price: "Rp 320,000/m", stock: 75, image: f2 },
    { id: 3, name: "Linen Collection", category: "Musim Panas", price: "Rp 280,000/m", stock: 30, image: f3 },
    { id: 4, name: "Wool Blend", category: "Musim Dingin", price: "Rp 520,000/m", stock: 25, image: f4 },
  ]);

  // Data pesanan dengan tanggal lengkap untuk filtering
  const orders = [
    { id: "ORD-F001", customer: "Ahmad Sulaiman", item: "Premium Silk Blend (5m)", status: "diterima", price: "Rp 2,250,000", date: "2025-12-06", amount: 2250000 },
    { id: "ORD-F002", customer: "Siti Rahayu", item: "Italian Cotton (3m)", status: "dikirim", price: "Rp 960,000", date: "2025-12-05", amount: 960000 },
    { id: "ORD-F003", customer: "Budi Hartono", item: "Linen Collection (4m)", status: "selesai", price: "Rp 1,120,000", date: "2025-12-03", amount: 1120000 },
    { id: "ORD-F004", customer: "Dewi Anggraini", item: "Wool Blend (2m)", status: "selesai", price: "Rp 1,040,000", date: "2025-11-28", amount: 1040000 },
    { id: "ORD-F005", customer: "Joko Widodo", item: "Premium Silk Blend (3m)", status: "dikirim", price: "Rp 1,350,000", date: "2025-11-25", amount: 1350000 },
    { id: "ORD-F006", customer: "Maya Sari", item: "Italian Cotton (4m)", status: "selesai", price: "Rp 1,280,000", date: "2025-10-15", amount: 1280000 },
    { id: "ORD-F007", customer: "Rudi Hartono", item: "Linen Collection (2m)", status: "selesai", price: "Rp 560,000", date: "2025-10-10", amount: 560000 },
    { id: "ORD-F008", customer: "Sari Dewi", item: "Wool Blend (3m)", status: "selesai", price: "Rp 1,560,000", date: "2024-12-20", amount: 1560000 },
    { id: "ORD-F009", customer: "Andi Pratama", item: "Premium Silk Blend (4m)", status: "selesai", price: "Rp 1,800,000", date: "2024-11-15", amount: 1800000 },
    { id: "ORD-F010", customer: "Rina Melati", item: "Italian Cotton (2m)", status: "selesai", price: "Rp 640,000", date: "2024-10-05", amount: 640000 },
  ];

  // Filter orders berdasarkan tahun dan bulan yang dipilih
  const filteredOrders = orders.filter(order => {
    const orderDate = new Date(order.date);
    const orderYear = orderDate.getFullYear().toString();
    const orderMonth = bulanOptions[orderDate.getMonth()];
    
    return orderYear === financeYear && orderMonth === financeMonth && order.status === "selesai";
  });

  // Total penjualan bulan ini
  const monthlySalesTotal = filteredOrders.reduce((total, order) => total + order.amount, 0);

  // Fungsi untuk mendapatkan data bulan sebelumnya
  const getPreviousMonthData = () => {
    const currentMonthIndex = bulanOptions.indexOf(financeMonth);
    const prevMonthIndex = currentMonthIndex > 0 ? currentMonthIndex - 1 : 11;
    const prevMonth = bulanOptions[prevMonthIndex];
    const prevYear = currentMonthIndex === 0 ? (parseInt(financeYear) - 1).toString() : financeYear;
    
    return {
      month: prevMonth,
      year: prevYear,
      income: financeData[prevYear as keyof typeof financeData]?.months[prevMonth as keyof typeof financeData[keyof typeof financeData]['months']] || 0
    };
  };

  // Fungsi untuk mendapatkan persentase kenaikan/penurunan
  const getGrowthPercentage = () => {
    const currentIncome = financeData[financeYear as keyof typeof financeData]?.months[financeMonth as keyof typeof financeData[keyof typeof financeData]['months']] || 0;
    const prevData = getPreviousMonthData();
    const prevIncome = prevData.income;
    
    if (prevIncome === 0) return 0;
    const percentage = ((currentIncome - prevIncome) / prevIncome) * 100;
    return percentage.toFixed(1);
  };

  const growthPercentage = getGrowthPercentage();
  const prevMonthData = getPreviousMonthData();
  const currentYearData = financeData[financeYear as keyof typeof financeData];

  const menuItems = [
    { icon: Store, label: "Produk", tab: "products" as Tab },
    { icon: Package, label: "Pesanan", tab: "orders" as Tab },
    { icon: DollarSign, label: "Keuangan Saya", tab: "finance" as Tab },
    { icon: User, label: "Profil", tab: "profile" as Tab },
  ];

  const orderFilters = [
    { key: "all" as OrderFilter, label: "All" },
    { key: "received" as OrderFilter, label: "Received" },
    { key: "pending" as OrderFilter, label: "Need to Ship" },
    { key: "shipped" as OrderFilter, label: "Shipped" },
    { key: "completed" as OrderFilter, label: "Completed" },
    { key: "returns" as OrderFilter, label: "Returns" },
  ];

  const allFilteredOrders = orderFilter === "all" ? orders : orders.filter(o => o.status === orderFilter);

  const handleLogout = () => navigate("/");

  const handleAddProduct = (data: { name: string; category: string; price: number; stock: number }) => {
    if (editProduct) {
      setProducts(prev => prev.map(p => p.id === editProduct.id ? { ...p, name: data.name, category: data.category, price: `Rp ${data.price.toLocaleString()}/m`, stock: data.stock } : p));
      toast({ title: "Produk Telah Terupdate!" });
    } else {
      const newProduct = { id: products.length + 1, name: data.name, category: data.category, price: `Rp ${data.price.toLocaleString()}/m`, stock: data.stock, image: f1 };
      setProducts(prev => [...prev, newProduct]);
      toast({ title: "Produk Telah Ditambahkan!" });
    }
    setEditProduct(null);
  };

  const handleEditProduct = (product: typeof products[0]) => {
    setEditProduct(product);
    setAddProductOpen(true);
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "diterima": return <Clock className="w-4 h-4" />;
      case "menunggu": return <AlertCircle className="w-4 h-4" />;
      case "dikirim": return <Truck className="w-4 h-4" />;
      case "selesai": return <CheckCircle className="w-4 h-4" />;
      case "dikembalikan": return <RefreshCcw className="w-4 h-4" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "diterima": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "menunggu": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "dikirim": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "selesai": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "dikembalikan": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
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

  return (
    <div className="min-h-screen bg-background flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center"><Store className="w-6 h-6 text-primary-foreground" /></div>
              <span className="text-xl font-bold font-serif text-foreground">Penjual Kain</span>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <button key={item.label} onClick={() => setActiveTab(item.tab)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === item.tab ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`}>
                <item.icon className="w-5 h-5" />{item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-border">
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors">
              <LogOut className="w-5 h-5" />Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-40 bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-lg hover:bg-accent">
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <h1 className="text-xl font-bold text-foreground">Dashboard Penjual Kain</h1>
            </div>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">S</div>
          </div>
        </header>

        <main className="p-6">
          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold font-serif text-foreground">Produk</h2>
                <Button variant="default" onClick={() => { setEditProduct(null); setAddProductOpen(true); }}><Plus className="w-4 h-4 mr-2" />Tambah Produk</Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="bg-card rounded-xl border border-border overflow-hidden">
                    <div className="aspect-video overflow-hidden"><img src={product.image} alt={product.name} className="w-full h-full object-cover" /></div>
                    <div className="p-4">
                      <p className="text-xs text-primary font-medium">{product.category}</p>
                      <h3 className="font-semibold text-foreground">{product.name}</h3>
                      <p className="text-primary font-bold mt-2">{product.price}</p>
                      <p className="text-sm text-muted-foreground">Stock: {product.stock}m</p>
                      <Button variant="outline" size="sm" className="w-full mt-4" onClick={() => handleEditProduct(product)}>
                        <Edit className="w-4 h-4 mr-2" />Edit Produk
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-serif text-foreground">Pesanan</h2>
              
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

              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-accent">
                      <tr>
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
                      {allFilteredOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-accent/50">
                          <td className="px-4 py-3 text-sm text-foreground font-medium">{order.id}</td>
                          <td className="px-4 py-3 text-sm text-foreground">{order.customer}</td>
                          <td className="px-4 py-3 text-sm text-foreground">{order.item}</td>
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
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedOrder(order);
                                setOrderDialogOpen(true);
                              }}
                            >
                              Lihat
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "finance" && (
            <div className="space-y-6">
              {/* Header dengan Filter */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-2xl font-bold font-serif text-foreground">Keuangan Saya</h2>
                <div className="flex gap-2">
                  <select 
                    value={financeYear} 
                    onChange={(e) => {
                      setFinanceYear(e.target.value);
                      // Reset ke bulan Januari saat ganti tahun jika bulan tidak tersedia
                      if (!financeData[e.target.value as keyof typeof financeData]?.months[financeMonth as keyof typeof financeData[keyof typeof financeData]['months']]) {
                        setFinanceMonth("Januari");
                      }
                    }} 
                    className="px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {Object.keys(financeData)
                      .sort((a, b) => parseInt(b) - parseInt(a))
                      .map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                  </select>
                  
                  <select 
                    value={financeMonth} 
                    onChange={(e) => setFinanceMonth(e.target.value)} 
                    className="px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {bulanOptions.map(bulan => (
                      <option 
                        key={bulan} 
                        value={bulan}
                        disabled={!currentYearData?.months[bulan as keyof typeof currentYearData.months]}
                      >
                        {bulan}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Statistik Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Pemasukan Tahunan */}
                <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-6 text-primary-foreground shadow-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-5 h-5" />
                    <p className="text-sm opacity-90">Total Pemasukan ({financeYear})</p>
                  </div>
                  <p className="text-3xl font-bold mt-2">
                    {formatRupiah(currentYearData?.total || 0)}
                  </p>
                  <p className="text-sm opacity-80 mt-2">
                    Rata-rata {formatRupiah(Math.round((currentYearData?.total || 0) / 12))}/bulan
                  </p>
                </div>
                
                {/* Pemasukan Bulanan */}
                <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Pemasukan Bulanan ({financeMonth} {financeYear})
                      </p>
                    </div>
                    {parseFloat(growthPercentage) !== 0 && (
                      <span className={`inline-flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${
                        parseFloat(growthPercentage) >= 0 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                          : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      }`}>
                        {parseFloat(growthPercentage) >= 0 
                          ? <TrendingUp className="w-3 h-3" />
                          : <TrendingDown className="w-3 h-3" />
                        }
                        {Math.abs(parseFloat(growthPercentage))}%
                      </span>
                    )}
                  </div>
                  <p className="text-3xl font-bold text-primary mt-2">
                    {formatRupiah(currentYearData?.months[financeMonth as keyof typeof currentYearData.months] || 0)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    vs {prevMonthData.month}: {formatRupiah(prevMonthData.income)}
                  </p>
                </div>
                
                {/* Ringkasan */}
                <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="w-4 h-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Ringkasan Bulan Ini</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground">Jumlah Transaksi</span>
                      <span className="font-bold">{filteredOrders.length} transaksi</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground">Bulan Terbaik</span>
                      <span className="font-bold text-primary">
                        {bestMonth.month}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground">Tren</span>
                      <span className={`font-bold ${
                        parseFloat(growthPercentage) >= 0 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {parseFloat(growthPercentage) >= 0 ? 'Meningkat' : 'Menurun'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grafik Bulanan */}
              <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-muted-foreground" />
                    <h3 className="font-semibold text-foreground">Pemasukan Per Bulan ({financeYear})</h3>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Total: {formatRupiah(currentYearData?.total || 0)}
                  </span>
                </div>
                <div className="flex items-end h-48 gap-1 md:gap-2 overflow-x-auto pb-4">
                  {bulanOptions.map((bulan) => {
                    const income = currentYearData?.months[bulan as keyof typeof currentYearData.months] || 0;
                    const maxIncome = Math.max(...Object.values(currentYearData?.months || {}));
                    const height = maxIncome > 0 ? (income / maxIncome) * 100 : 0;
                    const isActive = bulan === financeMonth;
                    
                    return (
                      <div key={bulan} className="flex-1 min-w-[50px] flex flex-col items-center">
                        <div className="text-xs text-muted-foreground mb-2">
                          {bulan.substring(0, 3)}
                        </div>
                        <div 
                          className={`w-full rounded-t-lg transition-all duration-300 cursor-pointer ${
                            isActive 
                              ? 'bg-primary' 
                              : 'bg-primary/30 hover:bg-primary/50'
                          }`}
                          style={{ height: `${height}%` }}
                          onClick={() => setFinanceMonth(bulan)}
                          title={`${bulan}: ${formatRupiah(income)}`}
                        />
                        <div className="text-xs mt-2 text-center font-medium">
                          {formatRupiah(income).replace('Rp', '').trim().split(',')[0]}JT
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Daftar Penjualan Terbaru */}
              <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Penjualan Terbaru ({financeMonth} {financeYear})</h3>
                  <span className="text-sm text-muted-foreground">
                    {filteredOrders.length} transaksi ditemukan
                  </span>
                </div>
                
                {filteredOrders.length > 0 ? (
                  <div className="space-y-4">
                    {filteredOrders.map((order) => (
                      <div 
                        key={order.id} 
                        className="flex items-center justify-between p-4 rounded-lg hover:bg-accent transition-colors border border-border"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Package className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{order.item}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {order.customer}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{order.price}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Package className="w-12 h-12 mx-auto text-muted-foreground" />
                    <p className="text-muted-foreground mt-2">Tidak ada transaksi pada bulan ini</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Coba pilih bulan atau tahun lain
                    </p>
                  </div>
                )}
                
                {/* Total Penjualan Bulan Ini */}
                {filteredOrders.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground font-medium">Total Penjualan Bulan Ini</span>
                      <span className="text-2xl font-bold text-primary">
                        {formatRupiah(monthlySalesTotal)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold font-serif text-foreground">Profil</h2>
                <Button variant="outline" onClick={handleLogout} className="text-destructive hover:bg-destructive/10"><LogOut className="w-4 h-4 mr-2" />Keluar</Button>
              </div>
              
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-4xl font-bold text-primary-foreground">{sellerProfile.storeName?.charAt(0) || "F"}</div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{sellerProfile.storeName}</h3>
                    <p className="text-primary">Penjual Kain Premium</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-muted-foreground">⭐ 4.8</span>
                      <span className="text-sm text-muted-foreground">• {sellerProfile.experience} in business</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Nama Toko/Pemilik</label><input type="text" value={sellerProfile.storeName || ""} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Email</label><input type="email" value={sellerProfile.email} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Nomor Telepon</label><input type="tel" value={sellerProfile.phone} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Riwayat</label><input type="text" value={sellerProfile.experience || ""} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Total Produk</label><input type="text" value={`${products.length} produk`} className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                  <div><label className="block text-sm font-medium text-muted-foreground mb-2">Rating</label><input type="text" value="4.8/5" className="w-full px-4 py-3 bg-background border border-border rounded-lg" readOnly /></div>
                </div>

                <div className="mt-6">
                  <Button variant="default" onClick={() => setEditProfileOpen(true)}>Edit Profile</Button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {sidebarOpen && <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      
      <AddProductDialog open={addProductOpen} onOpenChange={(open) => { setAddProductOpen(open); if (!open) setEditProduct(null); }} onSave={handleAddProduct} editProduct={editProduct} />
      <OrderViewDialog order={selectedOrder} open={orderDialogOpen} onOpenChange={setOrderDialogOpen} type="seller" />
      <EditProfileDialog open={editProfileOpen} onOpenChange={setEditProfileOpen} profileData={sellerProfile} onSave={handleProfileSave} userType="seller" />
    </div>
  );
};

export default SellerDashboard;