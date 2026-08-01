import { initializeApp } from "firebase/app";
import {
  getFirestore,
  doc,
  onSnapshot,
  setDoc,
} from "firebase/firestore";

// Ces valeurs viennent de la console Firebase (Paramètres du projet > Vos applications > Config web).
// En local, mets-les dans un fichier .env (voir .env.example).
// Sur Vercel, ajoute-les dans Project Settings > Environment Variables.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Un seul document Firestore par "espace de données" (todos, invités, budget, etc).
// Ecoute en temps réel: dès que l'un des deux modifie, l'autre voit le changement instantanément.
export function watchDoc(path, defaultValue, onChange) {
  const ref = doc(db, ...path.split("/"));
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        onChange(snap.data().value);
      } else {
        onChange(defaultValue);
      }
    },
    (err) => {
      console.error("Erreur de lecture Firestore:", err);
      onChange(defaultValue);
    }
  );
}

export async function writeDoc(path, value) {
  const ref = doc(db, ...path.split("/"));
  await setDoc(ref, { value, updatedAt: Date.now() });
}
