import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { auth, db } from './firebase';

export interface Entry {
  id: string;
  title: string;
  createdAt: Timestamp;
}

@Injectable({ providedIn: 'root' })
export class EntriesService {
  private col() {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Not logged in');
    return collection(db, 'users', uid, 'entries');
  }

  add(title: string) {
    return addDoc(this.col(), { title, createdAt: serverTimestamp() });
  }

  remove(id: string) {
    return deleteDoc(doc(this.col(), id));
  }

  // live-обновления
  watch(): Observable<Entry[]> {
    return new Observable<Entry[]>((sub) =>
      onSnapshot(
        query(this.col(), orderBy('createdAt', 'desc')),
        (snap) => sub.next(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Entry)),
        (err) => sub.error(err),
      ),
    );
  }
}
