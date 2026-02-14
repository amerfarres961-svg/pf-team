import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const SupportPage = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-8 text-center">
      <div className="glass-card rounded-xl p-12 space-y-6">
        <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
          <MessageCircle className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-2xl font-bold">تواصل معنا</h3>
        <p className="text-muted-foreground">
          فريق الدعم متاح على مدار الساعة لمساعدتك
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 p-4 rounded-xl border border-border bg-secondary/30 hover:border-primary/40 transition-colors"
          >
            <span className="font-semibold">تيليجرام</span>
            <Send className="w-5 h-5 text-blue-400" />
          </a>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 p-4 rounded-xl border border-border bg-secondary/30 hover:border-primary/40 transition-colors"
          >
            <span className="font-semibold">واتساب</span>
            <MessageCircle className="w-5 h-5 text-green-400" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
