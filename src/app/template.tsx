"use client";

import { motion } from "framer-motion";

// Soft page transition on every navigation (disabled automatically under reduced motion).
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="flex flex-1 flex-col"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
    >
      {children}
    </motion.div>
  );
}
