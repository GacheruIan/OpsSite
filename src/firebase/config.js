import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/firestore';
import 'firebase/storage';



const firebaseConfig = {
  apiKey: "AIzaSyA66k3rt5_lPu9IEPFQUJ0_gthvC67FQNk",
  authDomain: "opssite-5017c.firebaseapp.com",
  projectId: "opssite-5017c",
  storageBucket: "opssite-5017c.firebasestorage.app",
  messagingSenderId: "554956085582",
  appId: "1:554956085582:web:202a2b026efea2aadb261f"
};


//initialize firebase
firebase.initializeApp(firebaseConfig);

//initialize services
const projectAuth = firebase.auth();
const projectFirestore = firebase.firestore();
const projectStorage = firebase.storage();
//timestamp
const timestamp = firebase.firestoreTimestamp;


//export services
export { projectAuth, projectFirestore, projectStorage, timestamp };