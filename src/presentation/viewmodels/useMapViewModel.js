import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { RoadClosure } from '../../domain/entities/RoadClosure';

export class FirebaseRoadClosureRepository {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'roadClosures'));

    return snapshot.docs.map((doc) => {
      const data = doc.data();

      return new RoadClosure(
        doc.id,
        data.title,
        data.description,
        data.latitude,
        data.longitude
      );
    });
  }

  async save(roadClosure) {
    await addDoc(collection(db, 'roadClosures'), {
      title: roadClosure.title,
      description: roadClosure.description,
      latitude: roadClosure.latitude,
      longitude: roadClosure.longitude,
    });
  }
}