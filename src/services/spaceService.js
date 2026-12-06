import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from './firebase';

export function subscribeToSpaces(callback, onError) {
  const q = query(
    collection(db, 'espacos'),
    where('ativo', '==', true)
  );
  return onSnapshot(q, (snapshot) => {
    const spaces = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    spaces.sort((a, b) => (a.nome || '').localeCompare(b.nome || ''));
    callback(spaces);
  }, onError);
}
