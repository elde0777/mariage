import { useEffect, useRef, useState, useCallback } from "react";
import { watchDoc, writeDoc } from "./firebase";

// path ex: "wedding/todos" -> collection "wedding", document "todos"
export function useShared(path, defaultValue) {
  const [value, setValue] = useState(defaultValue);
  const [ready, setReady] = useState(false);
  const skipNextEcho = useRef(false);

  useEffect(() => {
    const unsub = watchDoc(path, defaultValue, (v) => {
      setValue(v);
      setReady(true);
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  const save = useCallback(
    async (next) => {
      setValue(next);
      try {
        await writeDoc(path, next);
      } catch (e) {
        console.error("Erreur de sauvegarde:", e);
      }
    },
    [path]
  );

  return [value, save, ready];
}
