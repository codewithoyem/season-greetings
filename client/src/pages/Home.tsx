import { Snowfall } from "@/components/Snowfall";
import { Countdown } from "@/components/Countdown";
import { WishForm } from "@/components/WishForm";
import { WishCard } from "@/components/WishCard";
import { useWishes } from "@/hooks/use-wishes";
import { motion } from "framer-motion";
import { Gift, Bell, Star } from "lucide-react";

export default function Home() {
  const { data: wishes, isLoading, error } = useWishes();

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Snowfall />

      {/* Hero Section */}
      <section className="relative z-10 min-h-[90vh] flex flex-col items-center justify-center p-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <Star className="w-16 h-16 md:w-24 md:h-24 text-accent mx-auto mb-4 animate-[spin_8s_linear_infinite]" />
          <h1 className="text-6xl md:text-8xl lg:text-9xl text-glow text-primary drop-shadow-2xl">
            Merry <span className="text-foreground">Christmas</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light">
            Bringing joy and warmth to your holiday season. Share your wishes with the world.
          </p>
        </motion.div>

        <Countdown />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-12 animate-bounce"
        >
          <span className="text-sm uppercase tracking-[0.2em] text-accent/80">Scroll to Wish</span>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Form & Info */}
          <div className="sticky top-8 space-y-8">
            <div className="text-center lg:text-left space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary border border-primary/20 backdrop-blur-sm">
                <Gift className="w-4 h-4" />
                <span className="text-sm font-semibold uppercase tracking-wider">Spread the Joy</span>
              </div>
              <h2 className="text-4xl md:text-5xl text-foreground">
                Make a Holiday Wish
              </h2>
              <p className="text-lg text-muted-foreground">
                The magic of Christmas is in sharing. Leave a message for your loved ones, 
                for the world, or for Santa himself.
              </p>
            </div>
            
            <WishForm />

            <div className="hidden lg:grid grid-cols-2 gap-4 pt-8">
              <div className="p-4 rounded-xl bg-secondary/30 border border-border">
                <Bell className="w-8 h-8 text-accent mb-2" />
                <h4 className="text-lg text-foreground">Festive Spirit</h4>
                <p className="text-sm text-muted-foreground">Join thousands spreading cheer.</p>
              </div>
              <div className="p-4 rounded-xl bg-secondary/30 border border-border">
                <Star className="w-8 h-8 text-accent mb-2" />
                <h4 className="text-lg text-foreground">Magical Moments</h4>
                <p className="text-sm text-muted-foreground">Create memories that last.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Wishes List */}
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                Latest Wishes
                <span className="text-sm font-normal text-muted-foreground ml-2 px-2 py-1 bg-secondary rounded-md">
                  {wishes?.length || 0}
                </span>
              </h3>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-secondary/20 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : error ? (
              <div className="p-8 text-center bg-destructive/10 rounded-2xl border border-destructive/20">
                <p className="text-destructive font-medium">Failed to load wishes. The elves are working on it!</p>
              </div>
            ) : wishes?.length === 0 ? (
              <div className="text-center py-20 bg-secondary/10 rounded-3xl border border-dashed border-border">
                <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 border border-border">
                  <Gift className="w-8 h-8 text-muted-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">No wishes yet</h4>
                <p className="text-muted-foreground">Be the first to spread some holiday cheer!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {wishes?.map((wish, i) => (
                  <WishCard key={wish.id} wish={wish} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-center text-muted-foreground border-t border-border/50 bg-background/50 backdrop-blur-lg">
        <p className="flex items-center justify-center gap-2 text-sm">
          Made with <span className="text-primary animate-pulse">❤</span> by Santa's Helpers
        </p>
      </footer>
    </div>
  );
}
