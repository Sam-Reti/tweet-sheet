import { inject, Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  collectionData,
} from '@angular/fire/firestore';

export interface Bird {
  id?: string;
  Species: string;
  Gender: string;
  Location: string;
  date?: Date;
}

@Injectable({
  providedIn: 'root',
})
export class Crudservice {
  firestore = inject(Firestore);

  addBird(bird: Bird) {
    const birdsCollection = collection(this.firestore, 'birds');
    return addDoc(birdsCollection, bird);
  }

  getBirds() {
    const birdsCollection = collection(this.firestore, 'birds');
    return collectionData(birdsCollection, { idField: 'id' });
  }

  updateBird(id: string, bird: Partial<Bird>) {
    const birdDoc = doc(this.firestore, 'birds', id);
    return updateDoc(birdDoc, bird);
  }

  deleteBird(id: string) {
    const birdDoc = doc(this.firestore, 'birds', id);
    return deleteDoc(birdDoc);
  }
}
