import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useShared } from "../useShared";
import { COUPLE } from "../constants";

function SpaceColumn({ storageKey }) {
  const [items, saveItems] = useShared(storageKey, []);
  const [draft, setDraft] = useState("");

  const add = () => {
    const text = draft.trim();
    if (!text) return;
    saveItems([...items, { id: `${Date.now()}`, text }]);
    setDraft("");
  };

  const remove = (id) => saveItems(items.filter((i) => i.id !== id));

  return (
    <div className="space-panel">
      <div className="add-row">
        <input
          className="text-input"
          placeholder="Une idée…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <button className="icon-btn accent" onClick={add} aria-label="Ajouter">
          <Plus size={18} />
        </button>
      </div>
      {items.length === 0 && <div className="empty small">Aucune idée pour l'instant.</div>}
      <div className="idea-list">
        {items.map((i) => (
          <div className="idea-card" key={i.id}>
            <span>{i.text}</span>
            <button className="icon-btn ghost" onClick={() => remove(i.id)} aria-label="Supprimer">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SpacePage() {
  const [tab, setTab] = useState("a");

  return (
    <div className="page">
      <div className="eyebrow">Espace privé</div>
      <h1 className="title serif-title">Nos idées, chacun son coin</h1>

      <div className="tabs">
        <button className={`tab-btn ${tab === "a" ? "active" : ""}`} onClick={() => setTab("a")}>
          {COUPLE.personB}
        </button>
        <button className={`tab-btn ${tab === "b" ? "active" : ""}`} onClick={() => setTab("b")}>
          {COUPLE.personA}
        </button>
      </div>

      {tab === "a" ? (
        <SpaceColumn storageKey="wedding/space-elian" />
      ) : (
        <SpaceColumn storageKey="wedding/space-nancy" />
      )}
    </div>
  );
}
