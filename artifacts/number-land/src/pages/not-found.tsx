import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";
import lostImage from "@/assets/lost-wilderness.png";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] w-full flex items-center justify-center p-4 animate-in fade-in zoom-in duration-700">
      <div className="max-w-md w-full bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-secondary/30 text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-secondary shadow-inner mb-8 bg-muted/30">
            <img 
              src={lostImage} 
              alt="Lost in the wilderness" 
              className="w-full h-full object-cover object-center"
            />
          </div>

          <h1 className="text-6xl font-serif font-bold text-primary mb-2 drop-shadow-sm">404</h1>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Lost in the Wilderness</h2>
          
          <p className="text-lg text-muted-foreground mb-8">
            The path you seek has faded into the mist. Even the wisest heroes cannot find this realm.
          </p>

          <Link href="/">
            <Button size="lg" className="font-serif tracking-widest uppercase shadow-lg hover:-translate-y-1 transition-all group">
              <Compass className="w-5 h-5 mr-2 group-hover:rotate-45 transition-transform duration-500" />
              Return to Hub
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
