import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 340, damping: 26 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-cyan-500/40 bg-[#0F172A]/95 px-4 py-3 text-sm font-medium text-slate-100 shadow-lg shadow-cyan-950/40 backdrop-blur-md"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
