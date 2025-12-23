import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Ruler, FileText } from "lucide-react";
import avatarImage from "@/assets/avatar-design.jpg";

interface OrderViewDialogProps {
  order: {
    id: string;
    customer: string;
    item: string;
    status: string;
    price: string;
    date: string;
  } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "tailor" | "seller";
}

const OrderViewDialog = ({ order, open, onOpenChange, type }: OrderViewDialogProps) => {
  if (!order) return null;

  const measurements = {
    chest: "96 cm",
    waist: "78 cm",
    hips: "100 cm",
    shoulder: "42 cm",
    armLength: "60 cm",
    inseam: "80 cm",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* 🔥 SCROLL FIX DI SINI */}
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Order Details – {order.id}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* ORDER SUMMARY */}
          <div className="bg-muted rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-semibold text-foreground">
                  {order.customer}
                </p>
                <p className="text-sm text-muted-foreground">
                  {order.item}
                </p>
              </div>
              <span className="text-primary font-bold">
                {order.price}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {order.date}
            </p>
          </div>

          {/* TAILOR VIEW */}
          {type === "tailor" && (
            <>
              {/* FLAT PATTERN */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">
                    Flat Pattern
                  </h3>
                </div>
                <div className="bg-muted rounded-lg p-4 aspect-video flex items-center justify-center">
                  <img
                    src={avatarImage}
                    alt="Pattern"
                    className="max-h-full rounded-lg"
                  />
                </div>
              </div>

              {/* BODY MEASUREMENTS */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Ruler className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">
                    Body Measurements
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(measurements).map(([key, value]) => (
                    <div key={key} className="bg-muted rounded-lg p-3">
                      <p className="text-xs text-muted-foreground capitalize">
                        {key.replace(/([A-Z])/g, " $1")}
                      </p>
                      <p className="font-semibold text-foreground">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* SELLER VIEW */}
          {type === "seller" && (
            <div>
              <h3 className="font-semibold text-foreground mb-3">
                Product Image
              </h3>
              <div className="bg-muted rounded-lg p-4">
                <img
                  src={avatarImage}
                  alt="Product"
                  className="w-full rounded-lg"
                />
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OrderViewDialog;
