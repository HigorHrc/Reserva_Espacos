import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';

export async function registerUser({ nome, email, senha, perfil }) {
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), senha);
  await updateProfile(credential.user, { displayName: nome.trim() });
  await setDoc(doc(db, 'usuarios', credential.user.uid), {
    nome: nome.trim(),
    email: email.trim().toLowerCase(),
    perfil,
    uid: credential.user.uid,
    criadoEm: serverTimestamp()
  });
  return credential.user;
}

export async function loginUser(email, senha) {
  return signInWithEmailAndPassword(auth, email.trim(), senha);
}

export async function logoutUser() {
  return signOut(auth);
}
