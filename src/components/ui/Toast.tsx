import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  const reducedMotion = useReducedMotionPref();

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex max-w-sm justify-end"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-[var(--accent-primary)]/45 bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] shadow-2xl"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-live)]" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
