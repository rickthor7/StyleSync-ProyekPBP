import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Star } from "lucide-react";

interface Fabric {
  id: number;
  name: string;
  price: string;
  priceNum?: number;
  color?: string;
  vendor?: string;
  category?: string;
  image: string;
}

interface FabricProfileDialogProps {
  fabric: Fabric | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddToFavorite?: (fabric: Fabric) => void;
  onSelect?: (fabric: Fabric) => void;
  isFavorite?: boolean;
}

const FabricProfileDialog = ({ 
  fabric, 
  open, 
  onOpenChange, 
  onAddToFavorite,
  onSelect,
  isFavorite = false 
}: FabricProfileDialogProps) => {
  if (!fabric) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-serif">{fabric.name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="aspect-video rounded-xl overflow-hidden">
            <img 
              src={fabric.image} 
              alt={fabric.name} 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3">
            {fabric.category && (
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                {fabric.category}
              </span>
            )}
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              {fabric.color && (
                <div>
                  <p className="text-muted-foreground">Color</p>
                  <p className="font-medium text-foreground">{fabric.color}</p>
                </div>
              )}
              {fabric.vendor && (
                <div>
                  <p className="text-muted-foreground">Vendor</p>
                  <p className="font-medium text-foreground">{fabric.vendor}</p>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span className="font-medium">4.8</span>
              <span className="text-muted-foreground">(120 reviews)</span>
            </div>

            <p className="text-2xl font-bold text-primary">{fabric.price}/m</p>
          </div>

          <div className="flex gap-3 pt-4">
            {onAddToFavorite && (
              <Button 
                variant={isFavorite ? "default" : "outline"} 
                onClick={() => onAddToFavorite(fabric)}
                className="flex-1"
              >
                <Heart className={`w-4 h-4 mr-2 ${isFavorite ? "fill-current" : ""}`} />
                {isFavorite ? "Favorited" : "Add to Favorite"}
              </Button>
            )}
            {onSelect && (
              <Button onClick={() => onSelect(fabric)} className="flex-1">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Select Fabric
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FabricProfileDialog;
