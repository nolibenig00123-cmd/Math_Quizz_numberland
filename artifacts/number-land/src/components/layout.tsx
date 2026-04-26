import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import batchEulerLogo from "@assets/batch-euler-logo_1777197006475.png";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary selection:text-white">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-primary/90 text-primary-foreground shadow-sm">
        <div className="container flex h-16 items-center px-4 max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2 mr-8">
            <span className="font-serif text-2xl font-bold tracking-wider text-[#ffca28] drop-shadow-sm">Number Land</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link
              href="/"
              className={cn(
                "transition-colors hover:text-[#ffca28]",
                location === "/" ? "text-[#ffca28]" : "text-white"
              )}
            >
              Home
            </Link>
            <Link
              href="/quizzes"
              className={cn(
                "transition-colors hover:text-[#ffca28]",
                location.startsWith("/quizzes") ? "text-[#ffca28]" : "text-white"
              )}
            >
              Quizzes
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
        {children}
      </main>

      <footer className="border-t border-border/40 bg-muted/50 py-8 text-center mt-12">
        <div className="container max-w-7xl mx-auto px-4 flex flex-col items-center gap-4">
          <img
            src={batchEulerLogo}
            alt="Batch Euler 2028 emblem"
            className="w-24 h-24 rounded-full shadow-md ring-2 ring-primary/30"
          />
          <div className="text-sm text-muted-foreground flex flex-col gap-2">
            <p className="font-serif font-bold text-primary">Created by:</p>
            <ul className="flex flex-col gap-1 text-foreground">
              <li>Harrah May Amson</li>
              <li>Joenila Alvia</li>
              <li>Jean Myrrh Alongonan</li>
              <li>Nicole Funa</li>
              <li>Trisha Faith Parrondo</li>
              <li>Noli Benig Jr.</li>
            </ul>
            <p className="italic mt-2">Batch Euler 2028</p>
            <p>&copy; 2026 Number Land. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
