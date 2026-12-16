import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// CRITICAL: Always pass firebaseConfig.firestoreDatabaseId explicitly
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const ADMIN_EMAILS = [
  'itramjanislam@gmail.com',
  'official.ramjanislam@gmail.com',
];

export const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
});

export function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  testConnection();
}

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutUser() {
  return signOut(auth);
}

export function subscribeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function checkIsAdminUser(user) {
  if (!user || !user.emailVerified) {
    return false;
  }
  const email = (user.email ?? '').toLowerCase();
  if (ADMIN_EMAILS.includes(email)) {
    return true;
  }
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return false;
  }
}

export async function fetchAllSiteSections() {
  const path = 'site_sections';
  try {
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      limit(20)
    );
    const snapshot = await getDocs(q);
    const result = {};
    snapshot.docs.forEach((docSnap) => {
      const payload = docSnap.data();
      if (payload && typeof payload.sectionId === 'string' && payload.data && typeof payload.data === 'object') {
        result[payload.sectionId] = payload.data;
      }
    });
    return result;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function publishSiteSection(sectionId, sanitizedData) {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in with Google as the site owner to publish changes live.');
  }
  const path = `site_sections/${sectionId}`;
  try {
    await setDoc(doc(db, 'site_sections', sectionId), {
      sectionId,
      isPublic: true,
      data: sanitizedData,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function submitInquiryToFirestore(record) {
  const safeDocId = record.id.replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `inquiries/${safeDocId}`;
  try {
    await setDoc(doc(db, 'inquiries', safeDocId), {
      refCode: record.id,
      name: record.name,
      email: record.email,
      service: record.service,
      budget: record.budget,
      brief: record.brief,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchInquiriesForAdmin() {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'inquiries';
  try {
    const q = query(
      collection(db, path),
      where('status', 'in', ['new', 'replied', 'archived']),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const ta = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
        const tb = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
        return tb - ta;
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatusInFirestore(docId, nextStatus) {
  const path = `inquiries/${docId}`;
  try {
    await updateDoc(doc(db, 'inquiries', docId), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryFromFirestore(docId) {
  const path = `inquiries/${docId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
