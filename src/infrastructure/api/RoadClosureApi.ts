
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

export class RoadClosureApi {
  async fetchClosures() {
    const snapshot = await getDocs(collection(db, 'roadClosures'));

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  }
}