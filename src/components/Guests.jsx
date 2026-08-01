import { useState } from "react";
import { Plus, Trash2, Wine, UtensilsCrossed, Sparkles } from "lucide-react";
import { useShared } from "../useShared";

const CHOICES = [
  { key: "vin", label: "Vin d'honneur", icon: Wine, color: "#9b83c4" },
  { key: "repas", label: "Repas", icon: UtensilsCrossed, color: "#e8b93e" },
  { key: "both", label: "Les deux", icon: Sparkles, color: "#6b7b4f" },
];

export default function Guests() {
  const [guests, saveGuests, ready] = useShared("wedding/guests", []);
  const [draft, setDraft] = useState("");

  const addGuest = () => {
    const name = draft.trim();
    if (!name) return;
    saveGuests([...guests, { id: `${Date.now()}`, name, choice: "both" }]);
    setDraft("");
  };

  const setChoice = (id, choice) => {
    saveGuests(guests.map((g) => (g.id === id ? { ...g, choice } : g)));
  };

  const removeGuest = (id) => saveGuests(guests.filter((g) => g.id !== id));

  const vinCount = guests.filter((g) => g.choice === "vin" || g.choice === "both").length;
  const repasCount = guests.filter((g) => g.choice === "repas" || g.choice === "both").length;
  const bothCount = guests.filter((g) => g.choice === "both").length;

  return (
    <div className="page">
      <div className="eyebrow">Invités</div>
      <h1 className="title serif-title">Qui vient, et pour quoi</h1>

      <div className="tally-row">
        <div className="tally-card">
          <Wine size={16} />
          <span className="tally-num">{vinCount}</span>
          <span className="tally-label">vin d'honneur</span>
        </div>
        <div className="tally-card">
          <UtensilsCrossed size={16} />
          <span className="tally-num">{repasCount}</span>
          <span className="tally-label">repas</span>
        </div>
        <div className="tally-card">
          <Sparkles size={16} />
          <span className="tally-num">{bothCount}</span>
          <span className="tally-label">les deux</span>
        </div>
      </div>

      <div className="add-row">
        <input
          className="text-input"
          placeholder="Nom de l'invité·e…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addGuest()}
        />
        <button className="icon-btn accent" onClick={addGuest} aria-label="Ajouter">
          <Plus size={18} />
        </button>
      </div>

      {ready && guests.length === 0 && (
        <div className="empty">Aucun invité pour l'instant — ajoutez le premier.</div>
      )}

      <div className="guest-list">
        {guests.map((g) => (
          <div className="guest-card" key={g.id}>
            <div className="guest-top">
              <span className="guest-name">{g.name}</span>
              <button className="icon-btn ghost" onClick={() => removeGuest(g.id)} aria-label="Supprimer">
                <Trash2 size={15} />
              </button>
            </div>
            <div className="guest-choices">
              {CHOICES.map((c) => {
                const Icon = c.icon;
                const active = g.choice === c.key;
                return (
                  <button
                    key={c.key}
                    className={`choice-pill ${active ? "active" : ""}`}
                    style={active ? { background: c.color, borderColor: c.color } : {}}
                    onClick={() => setChoice(g.id, c.key)}
                  >
                    <Icon size={13} />
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
