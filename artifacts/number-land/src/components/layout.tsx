import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import batchEulerLogo from "@assets/batch-euler-logo_1777197006475.png";
import { useGameState } from "@/lib/game-state";
import { useStudentSession } from "@/lib/student-session";
import { Flame, Compass, GraduationCap, LogOut } from "lucide-react";
import divider from "@/assets/ornamental-divider.png";
import { MusicPlayer } from "@/components/music-player";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { gameState } = useGameState();
  const { session, signOut } = useStudentSession();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground selection:bg-primary selection:text-white">
      <header className="sticky top-0 z-50 w-full border-b-2 border-secondary/40 bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-primary/90 text-primary-foreground shadow-md">
        <div className="container flex h-16 md:h-20 items-center px-4 md:px-8 max-w-6xl mx-auto justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center border-2 border-white shadow-inner group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <span className="font-serif text-2xl md:text-3xl font-bold tracking-wider text-[#ffca28] drop-shadow-sm group-hover:text-white transition-colors">Number Land</span>
          </Link>
          
          <div className="flex items-center gap-6 md:gap-8">
            <nav className="hidden sm:flex items-center gap-6 text-base font-serif font-bold tracking-wide">
              <Link
                href="/"
                className={cn(
                  "transition-all duration-300 py-2 relative hover:text-[#ffca28]",
                  location === "/" ? "text-[#ffca28]" : "text-white/80"
                )}
              >
                Home
                {location === "/" && <span className="absolute -bottom-[21px] md:-bottom-[29px] left-0 right-0 h-1 bg-[#ffca28] shadow-[0_-2px_10px_rgba(255,202,40,0.5)]"></span>}
              </Link>
              <Link
                href="/quizzes"
                className={cn(
                  "transition-all duration-300 py-2 relative hover:text-[#ffca28]",
                  location.startsWith("/quizzes") ? "text-[#ffca28]" : "text-white/80"
                )}
              >
                Quizzes
                {location.startsWith("/quizzes") && <span className="absolute -bottom-[21px] md:-bottom-[29px] left-0 right-0 h-1 bg-[#ffca28] shadow-[0_-2px_10px_rgba(255,202,40,0.5)]"></span>}
              </Link>
              {!session && (
                <Link
                  href="/join"
                  className={cn(
                    "transition-all duration-300 py-2 relative hover:text-[#ffca28]",
                    location === "/join" ? "text-[#ffca28]" : "text-white/80"
                  )}
                  data-testid="link-join"
                >
                  Join Class
                  {location === "/join" && <span className="absolute -bottom-[21px] md:-bottom-[29px] left-0 right-0 h-1 bg-[#ffca28] shadow-[0_-2px_10px_rgba(255,202,40,0.5)]"></span>}
                </Link>
              )}
            </nav>

            {session && (
              <div
                className="hidden md:flex items-center gap-2 bg-black/20 pl-3 pr-1 py-1 rounded-full border border-white/10 shadow-inner"
                title={`Signed in as ${session.name} in class ${session.groupCode}`}
                data-testid="badge-student-session"
              >
                <GraduationCap className="w-4 h-4 text-[#ffca28]" />
                <span className="text-xs font-bold text-white/90 font-serif max-w-[10rem] truncate">{session.name}</span>
                <span className="text-[10px] font-mono text-white/60">{session.groupCode}</span>
                <button
                  onClick={signOut}
                  title="Leave class"
                  className="ml-1 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  data-testid="button-sign-out"
                >
                  <LogOut className="w-3 h-3 text-white/80" />
                </button>
              </div>
            )}

            {gameState.streak > 0 && (
              <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-full border border-white/10 shadow-inner" title={`${gameState.streak} Day Streak`}>
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
                <span className="font-bold text-orange-400 font-mono text-sm">{gameState.streak}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
        {children}
      </main>

      <footer className="border-t border-border/40 bg-[#fdfbf7] mt-12 relative overflow-hidden">
        {/* Decorative Top Border */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-[url('/images/pattern-dots.svg')] opacity-20"></div>
        <div className="w-full flex justify-center -mt-[6px]">
          <img src={divider} alt="divider" className="w-64 opacity-50 drop-shadow-sm" />
        </div>
        
        <div className="container max-w-5xl mx-auto px-4 py-12 md:py-16 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 items-center justify-items-center md:justify-items-start">
            
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="bg-white p-3 rounded-full border border-border shadow-sm mb-4">
                <img
                  src={batchEulerLogo}
                  alt="Batch Euler 2028 emblem"
                  className="w-20 h-20 rounded-full"
                />
              </div>
              <p className="font-serif text-xl font-bold text-primary">Number Land</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs">An interactive mathematical quest crafted with magic and precision.</p>
              <p className="text-xs text-muted-foreground mt-6">&copy; 2026 Number Land. All rights reserved.</p>
            </div>

            <div className="flex flex-col md:items-end w-full">
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-border shadow-sm w-full max-w-md">
                <p className="font-serif font-bold text-primary mb-4 text-lg border-b border-border/50 pb-2 text-center md:text-left">Crafted By:</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-foreground font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Harrah May Amson</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Joenila Alvia</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Jean Myrrh Alongonan</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Nicole Funa</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Trisha Faith Parrondo</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Noli Benig Jr.</li>
                </ul>
                <div className="mt-6 pt-4 border-t border-border/50 text-center md:text-right">
                  <span className="inline-block bg-primary/5 text-primary text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-primary/10">Batch Euler 2028</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </footer>

      <MusicPlayer />
    </div>
  );
}
