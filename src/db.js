import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyD3388Nj8HImUp2MbxJSwUUbiGh7TLvZ74',
  authDomain: 'contact-book-8a626.firebaseapp.com',
  projectId: 'contact-book-8a626',
  storageBucket: 'contact-book-8a626.firebasestorage.app',
  messagingSenderId: '189883092533',
  appId: '1:189883092533:web:a258870729181a60236b7c',
  measurementId: 'G-T55J9Y04GH'
}

// Initialize Firebase & Firestore
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export default db
