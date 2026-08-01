import { useState } from "react";
import "./styles.css";
import Countdown from "./components/Countdown";
import TodoPage from "./components/TodoPage";
import Guests from "./components/Guests";
import SpacePage from "./components/SpacePage";
import BottomNav from "./components/BottomNav";
import { COUPLE } from "./constants";

export default function App() {
  const [page, setPage] = useState("countdown");

  const config = {
    initials: COUPLE.initials,
    date: COUPLE.weddingDate,
    startDate: COUPLE.startDate,
    venue: COUPLE.venue,
  };

  return (
    <div className="app-shell">
      {page === "countdown" && <Countdown config={config} />}
      {page === "todo" && <TodoPage />}
      {page === "guests" && <Guests />}
      {page === "space" && <SpacePage />}
      <BottomNav page={page} setPage={setPage} />
    </div>
  );
}
