import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Ruler, Package, MessageCircle } from "lucide-react";

interface Tailor {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  experience?: string;
  location?: string;
  orders?: number;
  price?: string;
  image: string;
}

interface TailorProfileDialogProps {
  tailor: Tailor | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChatClick?: () => void;
}

const TailorProfileDialog = ({ tailor, open, onOpenChange, onChatClick }: TailorProfileDialogProps) => {
  if (!tailor) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Tailor Profile</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Profile Header */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
              <img src={tailor.image} alt={tailor.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-foreground">{tailor.name}</h3>
              <p className="text-sm text-primary">{tailor.specialty}</p>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-medium">{tailor.rating}</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {tailor.experience && (
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Ruler className="w-4 h-4" />
                  <span className="text-xs">Experience</span>
                </div>
                <p className="font-semibold text-foreground">{tailor.experience}</p>
              </div>
            )}
            {tailor.location && (
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs">Location</span>
                </div>
                <p className="font-semibold text-foreground">{tailor.location}</p>
              </div>
            )}
            {tailor.orders && (
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Package className="w-4 h-4" />
                  <span className="text-xs">Orders</span>
                </div>
                <p className="font-semibold text-foreground">{tailor.orders} completed</p>
              </div>
            )}
            {tailor.price && (
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <span className="text-xs">Starting Price</span>
                </div>
                <p className="font-semibold text-primary">{tailor.price}</p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button className="flex-1" onClick={onChatClick}>
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat with Tailor
            </Button>
            <Button variant="outline" className="flex-1">
              Select Tailor
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TailorProfileDialog;
