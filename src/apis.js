import { initializeApp } from "firebase/app"
import { 
  getFirestore, 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  query,
  where
} from "firebase/firestore/lite"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD8KFm1wTAm4c_EFcuIi-FKGJ9YtBgPD2c",
  authDomain: "vanlife-7cff8.firebaseapp.com",
  projectId: "vanlife-7cff8",
  storageBucket: "vanlife-7cff8.firebasestorage.app",
  messagingSenderId: "1098888802915",
  appId: "1:1098888802915:web:44c7c6ccb665ee2401fe56"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

const vansCollectionRef = collection(db, "vans")

export async function getCollection(hostId = null) {
  const q = hostId ?  query(vansCollectionRef, where("hostId", "==", hostId)) : vansCollectionRef
  const snapshot = await getDocs(q)
  const vans = snapshot.docs.map((doc) => ({
    ...doc.data(),
    id: doc.id,
  }));
  return vans;
}

export async function getItem(id){
  const docRef = doc(db, "vans", id);
  const snapshot = await getDoc(docRef);
  const van = { ...snapshot.data(), id: snapshot.id };
  return van;
}

//function for Mirage JS
export async function getApiContent(url, id = null) {
  const path = id ? `${url}/${id}` : url;
  const res = await fetch(path);
  if (!res.ok) {
    throw {
      message: "Failed to fetch vans",
      statusText: res.statusText,
      status: res.status,
    };
  }
  const data = await res.json();
  return data;
}

export async function loginUser(creds) {
  const res = await fetch("/api/login", {
    method: "post",
    body: JSON.stringify(creds),
  });
  const data = await res.json();

  if (!res.ok) {
    throw {
      message: data.message,
      statusText: res.statusText,
      status: res.status,
    };
  }

  return data;
}
