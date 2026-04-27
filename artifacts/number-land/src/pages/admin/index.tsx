import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Crown, Plus, ArrowRight, Trash2 } from "lucide-react";
import {
  getAdminToken,
  setAdminToken,
  clearAdminToken,
  listAdminCodes,
} from "@/lib/student-session";

type GroupCard = {
  code: string;
  name: string;
  disabled: boolean;
  studentCount?: number;
};

export default function AdminHome() {
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [groups, setGroups] = useState<GroupCard[]>([]);
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  async function loadGroups() {
    const codes = listAdminCodes();
    const cards: GroupCard[] = [];
    for (const code of codes) {
      try {
        const res = await fetch(`${baseUrl}/api/groups/${encodeURIComponent(code)}`);
        if (res.ok) {
          const data = await res.json();
          cards.push({ code: data.code, name: data.name, disabled: data.disabled });
        } else if (res.status === 404) {
          clearAdminToken(code);
        }
      } catch {
        // ignore
      }
    }
    setGroups(cards);
  }

  useEffect(() => {
    void loadGroups();
  }, []);

  async function createGroup() {
    setError(null);
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Give your class a name first.");
      return;
    }
    setCreating(true);
    try {
      const res = await fetch(`${baseUrl}/api/groups`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });
      if (!res.ok) {
        setError("Could not create the class. Try again.");
        return;
      }
      const data = await res.json();
      setAdminToken(data.code, data.adminToken);
      setName("");
      await loadGroups();
    } finally {
      setCreating(false);
    }
  }

  function forgetGroup(code: string) {
    if (!confirm(`Remove access to "${code}" from this device? You'll need the admin token to manage it again.`)) return;
    clearAdminToken(code);
    setGroups((prev) => prev.filter((g) => g.code !== code));
  }

  return (
    <div className="max-w-4xl mx-auto py-10 animate-in fade-in duration-500">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary text-primary-foreground border-4 border-secondary shadow-lg mb-6">
          <Crown className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-3">Teacher's Hall</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Forge a class code, share it with your students, and watch their progress through Number Land.
        </p>
      </div>

      <Card className="shadow-xl border-2 border-primary/20 bg-gradient-to-b from-amber-50 to-white mb-10">
        <CardHeader>
          <CardTitle className="font-serif text-2xl text-primary flex items-center gap-2">
            <Plus className="w-6 h-6" /> Create a New Class
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="group-name" className="font-serif font-bold">Class Name</Label>
            <Input
              id="group-name"
              data-testid="input-group-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Grade 7 - Section A"
              maxLength={80}
              className="h-12"
              onKeyDown={(e) => e.key === "Enter" && createGroup()}
            />
          </div>
          {error && <p className="text-sm text-destructive font-medium">{error}</p>}
          <Button
            data-testid="button-create-group"
            onClick={createGroup}
            disabled={creating}
            className="font-serif font-bold"
            size="lg"
          >
            {creating ? "Forging..." : "Forge Access Code"}
          </Button>
        </CardContent>
      </Card>

      <div>
        <h2 className="font-serif text-2xl text-primary font-bold mb-4">Your Classes</h2>
        {groups.length === 0 ? (
          <p className="text-muted-foreground text-center py-12 italic">No classes yet. Create one above to get started.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {groups.map((g) => (
              <Card key={g.code} className="hover:shadow-lg transition-shadow border-2" data-testid={`card-group-${g.code}`}>
                <CardContent className="p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-serif text-lg font-bold text-primary">{g.name}</p>
                      <p className="font-mono text-2xl tracking-[0.3em] text-secondary mt-1">{g.code}</p>
                    </div>
                    {g.disabled && (
                      <span className="text-xs font-bold uppercase bg-muted text-muted-foreground px-2 py-1 rounded">Closed</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Link href={`/admin/groups/${g.code}`} className="flex-1">
                      <Button className="w-full font-serif" data-testid={`button-view-${g.code}`}>
                        Open Dashboard <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => forgetGroup(g.code)}
                      title="Remove from this device"
                    >
                      <Trash2 className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
