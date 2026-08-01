import { Clock, ListChecks, Users, Heart } from "lucide-react";

const TABS = [
  { key: "countdown", label: "Décompte", icon: Clock },
  { key: "todo", label: "À faire", icon: ListChecks },
  { key: "guests", label: "Invités", icon: Users },
  { key: "space", label: "Nous", icon: Heart },
];

export default function BottomNav({ page, setPage }) {
  return (
    <nav className="bottom-nav">
      {TABS.map((t) => {
        const Icon = t.icon;
        const active = page === t.key;
        return (
          <button
            key={t.key}
            className={`nav-btn ${active ? "active" : ""}`}
            onClick={() => setPage(t.key)}
          >
            <Icon size={20} />
            {t.label}
          </button>
        );
      })}
    </nav>
  );
}
