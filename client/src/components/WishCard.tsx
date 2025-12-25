import { type Wish } from "@shared/schema";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

const bgs = [
  "bg-red-900/30 border-red-800/50",
  "bg-green-900/30 border-green-800/50", 
  "bg-yellow-900/30 border-yellow-800/50"
];

export function WishCard({ wish, index }: { wish: Wish; index: number }) {
  // Rotate through background styles for visual variety
  const bgStyle = bgs[index % bgs.length];

  return (
    <motion.div
      variants={variants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`relative p-6 rounded-2xl border backdrop-blur-sm ${bgStyle} shadow-lg hover:shadow-xl transition-all`}
    >
      <Quote className="absolute top-4 right-4 w-8 h-8 text-white/10 rotate-180" />
      
      <div className="mb-4">
        <p className="text-lg leading-relaxed text-foreground/90 font-medium font-display tracking-wide">
          "{wish.message}"
        </p>
      </div>
      
      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-yellow-600 flex items-center justify-center text-xs font-bold text-accent-foreground shadow-inner">
          {wish.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-bold text-accent">{wish.name}</p>
          <p className="text-xs text-muted-foreground">
            {new Date(wish.createdAt || Date.now()).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric'
            })}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
