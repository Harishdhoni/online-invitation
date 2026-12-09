// Firebase for a guest who sends a wish: a separate Firebase app ("guest") with anonymous sign-in, so the wish carries
// its writer's uid and that guest can correct it later. Its own name keeps it from replacing (or being replaced by) an
// admin or editor signed in in the same browser. Loaded only when a guest sends or corrects a wish.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getFirestore, connectFirestoreEmulator } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { getAuth, connectAuthEmulator } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import { firebaseConfig, useEmulator, EMULATOR } from "./firebase-config.js";

export {
  doc, collection, addDoc, updateDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
export { signInAnonymously } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

export const app = initializeApp(firebaseConfig, "guest");
export const db = getFirestore(app);
export const auth = getAuth(app);
if(useEmulator){
  connectFirestoreEmulator(db, EMULATOR.host, EMULATOR.firestorePort);
  connectAuthEmulator(auth, EMULATOR.authUrl);
}
