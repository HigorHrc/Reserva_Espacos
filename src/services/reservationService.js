import {
  addDoc, collection, deleteDoc, doc, getDocs, onSnapshot, query,
  serverTimestamp, updateDoc, where
} from 'firebase/firestore';
import { db } from './firebase';

function overlaps(startA, endA, startB, endB) {
  return startA < endB && startB < endA;
}

async function checkAvailability({ spaceId, date, start, end, ignoreId = null }) {
  const q = query(
    collection(db, 'reservas'),
    where('espacoId', '==', spaceId),
    where('data', '==', date),
    where('status', '==', 'confirmada')
  );
  const snapshot = await getDocs(q);
  const conflict = snapshot.docs.some((item) => {
    if (item.id === ignoreId) return false;
    const reservation = item.data();
    return overlaps(start, end, reservation.horarioInicio, reservation.horarioFim);
  });
  if (conflict) throw new Error('Esse espaço já possui uma reserva nesse intervalo.');
}

export function subscribeToMyReservations(uid, callback, onError) {
  const q = query(
    collection(db, 'reservas'),
    where('usuarioId', '==', uid)
  );
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    items.sort((a, b) => (b.data || '').localeCompare(a.data || ''));
    callback(items);
  }, onError);
}

export async function createReservation(data) {
  await checkAvailability({
    spaceId: data.espacoId,
    date: data.data,
    start: data.horarioInicio,
    end: data.horarioFim
  });
  return addDoc(collection(db, 'reservas'), {
    ...data,
    status: 'confirmada',
    criadoEm: serverTimestamp(),
    atualizadoEm: serverTimestamp()
  });
}

export async function updateReservation(id, data) {
  await checkAvailability({
    spaceId: data.espacoId,
    date: data.data,
    start: data.horarioInicio,
    end: data.horarioFim,
    ignoreId: id
  });
  return updateDoc(doc(db, 'reservas', id), {
    ...data,
    atualizadoEm: serverTimestamp()
  });
}

export async function deleteReservation(id) {
  return deleteDoc(doc(db, 'reservas', id));
}


export function subscribeToAllReservations(callback, onError) {
  const q = query(collection(db, 'reservas'));

  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data()
    }));

    items.sort((a, b) => {
      const dateA = `${a.data || ''} ${a.horarioInicio || ''}`;
      const dateB = `${b.data || ''} ${b.horarioInicio || ''}`;
      return dateA.localeCompare(dateB);
    });

    callback(items);
  }, onError);
}