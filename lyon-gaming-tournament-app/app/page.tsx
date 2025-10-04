
"use client";
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy, Gamepad2, Users2, ShieldCheck, ChevronRight, CalendarDays, Clock3,
  Crown, Coins, Search, Filter as FilterIcon, Menu, X, CheckCircle2, UploadCloud,
  MessageSquare, Bell, LogIn, UserPlus, Wallet, Plus, Swords, PlayCircle,
  ExternalLink, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const MOCK_TOURNAMENTS = [
  { id: "lg-valorant-open", title: "LG Valorant Open", game: "Valorant", platform: "PC", region: "NA",
    prize: 2500, entryTokens: 0, type: "5v5", start: "Oct 12, 2025", startsIn: "8d", status: "upcoming",
    slots: { filled: 48, total: 64 }, tags: ["Anti-cheat", "Verified Admins"],
    streams: [{ name: "ApexLynxTV", url: "https://twitch.tv/placeholder", live: true }],
    standings: [{ seed: 1, name: "OmegaWolves", record: "4-0" }, { seed: 2, name: "Crimson Pride", record: "3-1" }]
  },
  { id: "lg-fc25-cup", title: "FC 25 Weekend Cup", game: "EA FC 25", platform: "PS5", region: "EU",
    prize: 1000, entryTokens: 5, type: "1v1", start: "Oct 5, 2025", startsIn: "Tomorrow", status: "upcoming",
    slots: { filled: 92, total: 128 }, tags: ["Verified", "Best of 3"], streams: [], standings: [] },
  { id: "lg-cod-2v2", title: "Warzone 2v2 Kill Race", game: "Call of Duty", platform: "PC/Xbox/PS5", region: "NA/EU",
    prize: 5000, entryTokens: 10, type: "2v2", start: "Live Now", startsIn: "Live", status: "live",
    slots: { filled: 212, total: 256 }, tags: ["Live Leaderboard", "Streamer Friendly"],
    streams: [{ name: "WarzCrack", url: "https://twitch.tv/placeholder", live: true }],
    standings: [{ seed: 1, name: "DropShotDuo", record: "5-1" }] },
];

const MOCK_LEADERBOARD = [
  { team: "OmegaWolves", points: 1820, rank: 1 },
  { team: "Crimson Pride", points: 1745, rank: 2 },
  { team: "Apex Lynx", points: 1660, rank: 3 },
  { team: "Lyon Gaming", points: 1625, rank: 4 },
  { team: "Nebula Squad", points: 1540, rank: 5 },
];

const StatChip = ({ icon: Icon, label }: any) => (
  <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-sm">
    <Icon className="h-4 w-4" />
    <span>{label}</span>
  </div>
);

const Pill = ({ children, tone = "default" }: any) => (
  <span className={
      "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium " +
      (tone === "success"
        ? "bg-emerald-500/15 text-emerald-300"
        : tone === "danger"
        ? "bg-red-500/15 text-red-300"
        : tone === "warning"
        ? "bg-amber-500/15 text-amber-300"
        : "bg-zinc-700/40 text-zinc-200")
    }>
    {children}
  </span>
);

const SectionHeader = ({ eyebrow, title, cta }: any) => (
  <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-red-400/90">{eyebrow}</p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
    </div>
    {cta}
  </div>
);

const WalletBar = ({ user }: any) => (
  <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs">
    <Wallet className="h-4 w-4"/>
    <span className="tabular-nums">{user.tokens} tokens</span>
    <Button size="sm" className="h-7"><Plus className="mr-1 h-3 w-3"/>Buy</Button>
  </div>
);

const Nav = ({ onOpenAuth, user, onToggleAuth }: any) => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/60 bg-black/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-red-700 text-white shadow-lg">
            <Crown className="h-5 w-5" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-white">Lyon Gaming</span>
          <span className="ml-2 rounded bg-red-600/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-red-300">Tournaments</span>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          <a href="#tournaments" className="hover:text-white">Tournaments</a>
          <a href="#how" className="hover:text-white">How it works</a>
          <a href="#leaderboard" className="hover:text-white">Leaderboards</a>
          <a href="#report" className="hover:text-white">Report Match</a>
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <WalletBar user={user} />
          {!user.authed ? (
            <>
              <Button variant="secondary" onClick={onOpenAuth}><LogIn className="mr-2 h-4 w-4"/>Sign in</Button>
              <Button onClick={onOpenAuth}><UserPlus className="mr-2 h-4 w-4"/>Create account</Button>
            </>
          ) : (
            <Button variant="secondary" onClick={onToggleAuth}>Sign out</Button>
          )}
        </div>
        <button className="grid place-items-center rounded-lg border border-zinc-800 p-2 text-zinc-300 md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}
        </button>
      </div>
      <div className={`md:hidden ${open ? "block" : "hidden"} border-t border-zinc-800 bg-black/90 px-4 py-3`}>
        <div className="flex flex-col gap-3 text-sm text-zinc-200">
          <a href="#tournaments" onClick={() => setOpen(false)}>Tournaments</a>
          <a href="#how" onClick={() => setOpen(false)}>How it works</a>
          <a href="#leaderboard" onClick={() => setOpen(false)}>Leaderboards</a>
          <a href="#report" onClick={() => setOpen(false)}>Report Match</a>
          <div className="mt-2 flex gap-2">
            {!user.authed ? (
              <>
                <Button variant="secondary" className="w-full" onClick={onOpenAuth}>Sign in</Button>
                <Button className="w-full" onClick={onOpenAuth}>Create</Button>
              </>
            ) : (
              <Button variant="secondary" className="w-full" onClick={onToggleAuth}>Sign out</Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

const Hero = ({ onOpenAuth, user }: any) => (
  <section className="relative isolate overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black">
    <div className="absolute inset-0 -z-10 opacity-30 [background:radial-gradient(60%_40%_at_50%_0%,#ef4444,transparent_60%)]"/>
    <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-10 md:grid-cols-2 md:items-center md:pb-24 md:pt-16">
      <div>
        <motion.h1 initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="text-balance text-4xl font-extrabold leading-tight text-white sm:text-5xl">
          Compete in admin-run <span className="text-red-500">tournaments</span> — fair by design.
        </motion.h1>
        <p className="mt-4 max-w-xl text-zinc-300">
          Only verified admins create and advance brackets. Players and teams must have an account and enter using tokens (or join free events).
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {user.role === "admin" ? (
            <Button>
              Create a tournament <ChevronRight className="ml-1 h-4 w-4"/>
            </Button>
          ) : (
            <Button variant="secondary" onClick={() => document.getElementById("tournaments")?.scrollIntoView({behavior:'smooth'})}>
              Browse events
            </Button>
          )}
          <div className="flex items-center gap-3 pl-2 text-xs text-zinc-400">
            <StatChip icon={ShieldCheck} label="Admin-only hosting"/>
            <StatChip icon={Users2} label="Accounts required"/>
            <StatChip icon={Trophy} label="Token entry"/>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Filters = ({ query, setQuery, game, setGame, region, setRegion, status, setStatus }: any) => (
  <div className="flex flex-col gap-3 md:flex-row md:items-center">
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"/>
      <Input value={query} onChange={(e:any)=>setQuery(e.target.value)} placeholder="Search tournaments" className="pl-9"/>
    </div>
    <Select value={game} onValueChange={setGame}>
      <SelectTrigger className="w-[170px]"><SelectValue placeholder="Game"/></SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Games</SelectItem>
        <SelectItem value="Valorant">Valorant</SelectItem>
        <SelectItem value="EA FC 25">EA FC 25</SelectItem>
        <SelectItem value="Call of Duty">Call of Duty</SelectItem>
        <SelectItem value="Rocket League">Rocket League</SelectItem>
      </SelectContent>
    </Select>
    <Select value={region} onValueChange={setRegion}>
      <SelectTrigger className="w-[150px]"><SelectValue placeholder="Region"/></SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Regions</SelectItem>
        <SelectItem value="NA">NA</SelectItem>
        <SelectItem value="EU">EU</SelectItem>
      </SelectContent>
    </Select>
    <Select value={status} onValueChange={setStatus}>
      <SelectTrigger className="w-[170px]"><SelectValue placeholder="Status"/></SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All</SelectItem>
        <SelectItem value="live">Live</SelectItem>
        <SelectItem value="upcoming">Upcoming</SelectItem>
      </SelectContent>
    </Select>
  </div>
);

const StreamBadge = ({ s }: any) => (
  <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-200 hover:border-red-600">
    <PlayCircle className={`h-3 w-3 ${s.live ? 'text-red-400' : 'text-zinc-400'}`}/>
    <span>{s.name}</span>
    <ExternalLink className="h-3 w-3"/>
    {s.live && <Pill tone="danger">LIVE</Pill>}
  </a>
);

const StandingsTable = ({ rows }: any) => (
  <div className="overflow-hidden rounded-lg border border-zinc-800">
    <table className="min-w-full text-sm">
      <thead className="bg-zinc-950 text-zinc-300">
        <tr>
          <th className="px-3 py-2 text-left">Seed</th>
          <th className="px-3 py-2 text-left">Team / Player</th>
          <th className="px-3 py-2 text-left">Record</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-800">
        {rows.map((r:any, i:number) => (
          <tr key={i} className="hover:bg-zinc-900/40">
            <td className="px-3 py-2 text-zinc-400">{r.seed}</td>
            <td className="px-3 py-2 text-white">{r.name}</td>
            <td className="px-3 py-2 text-zinc-300">{r.record}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const AdminControls = ({ t }: any) => (
  <div className="mt-3 rounded-lg border border-red-500/30 bg-red-500/5 p-3 text-xs">
    <div className="mb-2 flex items-center gap-2 font-semibold text-red-300"><Swords className="h-4 w-4"/> Admin Controls</div>
    <div className="flex flex-wrap gap-2">
      <Button size="sm" className="h-7"><ArrowRight className="mr-1 h-3 w-3"/>Advance Round</Button>
      <Button size="sm" variant="secondary" className="h-7">Set Winner</Button>
      <Button size="sm" variant="secondary" className="h-7">Seed Teams</Button>
    </div>
    <p className="mt-2 text-zinc-400">Only admins can modify brackets and rulings.</p>
  </div>
);

const TournamentCard = ({ t, user, onJoin }: any) => (
  <Card className="group transition hover:border-red-600/50">
    <CardHeader>
      <CardTitle className="flex items-center justify-between">
        <span className="truncate pr-2">{t.title}</span>
        <div className="flex items-center gap-2">
          {t.status === "live" ? <Pill tone="danger">LIVE</Pill> : <Pill>{t.startsIn}</Pill>}
          <Badge>{t.type}</Badge>
        </div>
      </CardTitle>
    </CardHeader>
    <CardContent className="grid gap-3 text-sm">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <div className="flex items-center gap-2"><Gamepad2 className="h-4 w-4"/>{t.game}</div>
        <div className="flex items-center gap-2"><CalendarDays className="h-4 w-4"/>{t.start}</div>
        <div className="flex items-center gap-2"><Coins className="h-4 w-4"/>{t.entryTokens>0?`${t.entryTokens} tokens`:'Free'}</div>
        <div className="flex items-center gap-2"><Clock3 className="h-4 w-4"/>Slots {t.slots.filled}/{t.slots.total}</div>
      </div>
      {t.streams?.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {t.streams.map((s:any, i:number) => <StreamBadge s={s} key={i}/>) }
        </div>
      )}
      {t.standings?.length > 0 && (
        <div className="pt-2">
          <div className="mb-2 text-xs font-semibold text-zinc-400">Current Standings</div>
          <StandingsTable rows={t.standings} />
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <Button onClick={() => onJoin(t)}>
          {user.authed ? (t.entryTokens>0 ? `Join • ${t.entryTokens} tokens` : 'Join • Free') : 'Sign in to join'}
        </Button>
        <Button variant="secondary">View details</Button>
      </div>
      {user.role === "admin" && <AdminControls t={t} />}
    </CardContent>
  </Card>
);

export default function Page() {
  const [user, setUser] = useState({ authed: true, role: "player", tokens: 7 });
  const [query, setQuery] = useState("");
  const [game, setGame] = useState("all");
  const [region, setRegion] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    return MOCK_TOURNAMENTS.filter((t) => {
      const q = query.toLowerCase();
      const matchesQ = !q || [t.title, t.game, t.platform, t.region, t.type].join(" ").toLowerCase().includes(q);
      const matchesGame = game === "all" || t.game === game;
      const matchesRegion = region === "all" || t.region.includes(region);
      const matchesStatus = status === "all" || t.status === status;
      return matchesQ && matchesGame && matchesRegion && matchesStatus;
    });
  }, [query, game, region, status]);

  function handleJoin(t:any) {
    if (!user.authed) {
      alert("Sign in first");
      return;
    }
    if (t.entryTokens > 0) {
      if (user.tokens < t.entryTokens) {
        alert("Not enough tokens. Please purchase more.");
        return;
      }
      setUser((u) => ({ ...u, tokens: u.tokens - t.entryTokens }));
      alert(`Joined ${t.title} using ${t.entryTokens} tokens!`);
    } else {
      alert(`Joined ${t.title} (free entry).`);
    }
  }

  return (
    <div className="min-h-screen bg-black text-zinc-200">
      <header className="sticky top-0 z-40 w-full border-b border-zinc-800/60 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-red-700 text-white shadow-lg">
              <Crown className="h-5 w-5" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-white">Lyon Gaming</span>
            <span className="ml-2 rounded bg-red-600/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-red-300">Tournaments</span>
          </div>
          <WalletBar user={user} />
        </div>
      </header>

      <Hero user={user} />

      <section id="tournaments" className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeader
          eyebrow="Compete"
          title="Live & Upcoming Tournaments"
          cta={user.role === "admin" ? (<Button>Host an event</Button>) : null}
        />
        <div className="mt-6 flex items-center justify-between gap-3">
          <Filters
            query={query}
            setQuery={setQuery}
            game={game}
            setGame={setGame}
            region={region}
            setRegion={setRegion}
            status={status}
            setStatus={setStatus}
          />
          <Button variant="secondary"><FilterIcon className="mr-2 h-4 w-4"/>More filters</Button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (<TournamentCard t={t} key={t.id} user={user} onJoin={handleJoin} />))}
        </div>
      </section>

      <section id="leaderboard" className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeader eyebrow="Seasons" title="Top Teams & Players" cta={<Button variant="secondary">View full standings</Button>} />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-white">Global Teams</CardTitle></CardHeader>
            <CardContent className="p-0">
              <ul className="divide-y divide-zinc-800">
                {MOCK_LEADERBOARD.map((row) => (
                  <li className="flex items-center justify-between px-5 py-4" key={row.rank}>
                    <div className="flex items-center gap-3">
                      <div className="grid h-8 w-8 place-items-center rounded-lg bg-zinc-900 text-zinc-200">{row.rank}</div>
                      <span className="font-medium text-white">{row.team}</span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300"><Crown className="h-4 w-4"/>{row.points}</div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-white">Announcements</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm text-zinc-300">
              <div className="flex items-start gap-3"><Bell className="mt-0.5 h-4 w-4 text-red-400"/>Season 4 starts Oct 15 — new anti-smurf checks and regional seeding rules.</div>
              <div className="flex items-start gap-3"><Bell className="mt-0.5 h-4 w-4 text-red-400"/>Streamer Mode adds automated overlay for live leaderboards.</div>
              <div className="flex items-start gap-3"><Bell className="mt-0.5 h-4 w-4 text-red-400"/>Looking for staff: referees, dispute reviewers, community mods.</div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-zinc-800 bg-black/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 text-white">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-red-700">
                <Crown className="h-4 w-4"/>
              </div>
              <span className="font-semibold">Lyon Gaming</span>
            </div>
            <p className="mt-3 text-sm text-zinc-400">Admin-hosted tournaments for competitive gamers. Fair, fast, and fun.</p>
          </div>
        </div>
        <div className="border-t border-zinc-800 py-4 text-center text-xs text-zinc-500">© {new Date().getFullYear()} Lyon Gaming. All rights reserved.</div>
      </footer>
    </div>
  );
}
