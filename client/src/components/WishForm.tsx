import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertWishSchema, type InsertWish } from "@shared/schema";
import { useCreateWish } from "@/hooks/use-wishes";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function WishForm() {
  const { toast } = useToast();
  const createWish = useCreateWish();
  
  const form = useForm<InsertWish>({
    resolver: zodResolver(insertWishSchema),
    defaultValues: {
      name: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertWish) => {
    createWish.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Wish Sent! 🎄",
          description: "Your holiday wish has been added to the board.",
          className: "bg-primary text-primary-foreground border-none"
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Oh no! 🎅",
          description: "Something went wrong sending your wish. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="w-full max-w-md mx-auto relative group"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-yellow-500 to-green-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative bg-card/80 backdrop-blur-md border border-border rounded-2xl p-6 md:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-primary/10 rounded-full">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-foreground">Make a Wish</h3>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">Your Name</label>
            <input
              {...form.register("name")}
              placeholder="Santa Claus"
              className="w-full px-4 py-3 bg-background/50 border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all placeholder:text-muted-foreground/50 text-foreground"
            />
            {form.formState.errors.name && (
              <p className="text-destructive text-xs ml-1">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">Your Message</label>
            <textarea
              {...form.register("message")}
              placeholder="Wishing peace and joy to everyone..."
              rows={3}
              className="w-full px-4 py-3 bg-background/50 border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all placeholder:text-muted-foreground/50 text-foreground resize-none"
            />
            {form.formState.errors.message && (
              <p className="text-destructive text-xs ml-1">{form.formState.errors.message.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={createWish.isPending}
            className="w-full mt-4 bg-gradient-to-r from-primary to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-primary/20 transform transition-all duration-200 hover:-translate-y-1 hover:shadow-xl active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group/btn"
          >
            {createWish.isPending ? (
              <span className="animate-pulse">Sending to North Pole...</span>
            ) : (
              <>
                Send Wish
                <Send className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
