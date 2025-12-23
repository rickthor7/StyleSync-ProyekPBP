import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles, Star } from "lucide-react";

interface Design {
  id: number;
  name: string;
  style: string;
  mood: string;
  image: string;
  description?: string;
}

interface DesignProfileDialogProps {
  design: Design | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddToFavorite?: (design: Design) => void;
  isFavorite?: boolean;
}

const DesignProfileDialog = ({ 
  design, 
  open, 
  onOpenChange, 
  onAddToFavorite,
  isFavorite = false 
}: DesignProfileDialogProps) => {
  if (!design) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-serif">{design.name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <Sparkles className="w-16 h-16 text-primary" />
          </div>

          <div className="space-y-3">
            <div className="flex gap-2">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                {design.style}
              </span>
              <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary-foreground text-sm font-medium rounded-full">
                {design.mood}
              </span>
            </div>

            {design.description && (
              <p className="text-muted-foreground text-sm">{design.description}</p>
            )}

            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span className="font-medium">4.9</span>
              <span className="text-muted-foreground">(85 likes)</span>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            {onAddToFavorite && (
              <Button 
                variant={isFavorite ? "default" : "outline"} 
                onClick={() => onAddToFavorite(design)}
                className="flex-1"
              >
                <Heart className={`w-4 h-4 mr-2 ${isFavorite ? "fill-current" : ""}`} />
                {isFavorite ? "Favorited" : "Add to Favorite"}
              </Button>
            )}
            <Button className="flex-1">
              <Sparkles className="w-4 h-4 mr-2" />
              Use Design
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DesignProfileDialog;
