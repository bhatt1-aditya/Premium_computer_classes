import { X, Wallet } from "lucide-react";
import { FeeStatusLookupCard } from "./FeeStatusSection";

interface FeeStatusModalProps {
  open: boolean;
  onClose: () => void;
}

const FeeStatusModal = ({ open, onClose }: FeeStatusModalProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl rounded-3xl bg-background border border-border p-6 md:p-8 shadow-2xl max-h-[92vh] overflow-y-auto text-center">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-muted/80 transition cursor-pointer"
          aria-label="Close fee status modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
          <Wallet className="h-7 w-7 text-primary" />
        </div>

        <h3 className="font-display text-2xl font-bold text-foreground mb-2">
          Student Fee & Payment Status
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          Enter your Roll Number or Registered Phone Number to view paid amount & rest amount.
        </p>

        <FeeStatusLookupCard />
      </div>
    </div>
  );
};

export default FeeStatusModal;
