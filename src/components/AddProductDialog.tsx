import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Tables } from "@/integrations/supabase/types";

interface AddProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (product: {
    name: string;
    category: string;
    price: number;
    stock: number;
  }) => void;
  editProduct?: {
  id?: string;
  name: string;
  category?: string;
  price_per_meter?: number;
  stock_meters?: number;
  created_at?: string;
} | null;
}

const categories = ["Formal", "Casual", "Summer", "Winter", "Evening", "Streetwear"];

const AddProductDialog = ({ open, onOpenChange, onSave, editProduct }: AddProductDialogProps) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Formal");
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);

  // Update state ketika editProduct berubah
  useEffect(() => {
    if (editProduct) {
      setName(editProduct.name);
      setCategory(editProduct.category || "Formal");
      setPrice(editProduct.price_per_meter || 0);
      setStock(editProduct.stock_meters || 0);
    } else {
      setName("");
      setCategory("Formal");
      setPrice(0);
      setStock(0);
    }
  }, [editProduct, open]);

  const handleSave = () => {
    if (!name.trim()) {
      alert("Nama kain harus diisi");
      return;
    }
    if (price <= 0) {
      alert("Harga harus lebih dari 0");
      return;
    }
    if (stock < 0) {
      alert("Stock tidak boleh negatif");
      return;
    }

    onSave({ name, category, price, stock });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {editProduct ? "Edit Produk" : "Tambah Produk Baru"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Nama Kain</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Premium Silk"
              className="w-full px-4 py-3 bg-background border border-border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Kategori</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Harga per Meter (Rp)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              placeholder="450000"
              className="w-full px-4 py-3 bg-background border border-border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Stok (meter)</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(Number(e.target.value))}
              placeholder="50"
              className="w-full px-4 py-3 bg-background border border-border rounded-lg"
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Batal</Button>
          <Button onClick={handleSave}>{editProduct ? "Update" : "Tambah Produk"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductDialog;
