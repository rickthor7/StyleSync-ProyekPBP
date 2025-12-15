import { Scissors } from "lucide-react";

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center">
      <div className="relative">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center animate-pulse">
          <Scissors className="w-8 h-8 text-primary-foreground" />
        </div>
        <div className="absolute -inset-2 border-2 border-primary/30 rounded-3xl animate-ping" />
      </div>
      <p className="mt-6 text-xl font-serif font-bold text-foreground animate-pulse">
        StyleSync
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Loading your fashion experience...
      </p>
    </div>
  );
};

export default PageLoader;
