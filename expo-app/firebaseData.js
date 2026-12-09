import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from './firebase';

const emptyProfile = (user) => ({
  name: user.displayName || '',
  email: user.email || '',
  university: '',
  skills: [],
  education: [],
  experience: [],
});

export async function loadUserProfile(uid, user) {
  const profileRef = doc(db, 'users', uid);
  const profileSnapshot = await getDoc(profileRef);
  if (!profileSnapshot.exists()) {
    return emptyProfile(user);
  }
  const stored = profileSnapshot.data();
  return {
    ...emptyProfile(user),
    ...stored,
    name: typeof stored.name === 'string' ? stored.name : user.displayName || '',
    email: typeof stored.email === 'string' ? stored.email : user.email || '',
    university: typeof stored.university === 'string' ? stored.university : '',
    skills: Array.isArray(stored.skills) ? stored.skills : [],
    education: Array.isArray(stored.education) ? stored.education : [],
    experience: Array.isArray(stored.experience) ? stored.experience : [],
  };
}

export function saveUserProfile(uid, profile) {
  return setDoc(doc(db, 'users', uid), {
    ...profile,
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function loadSavedJobs(uid) {
  const snapshot = await getDocs(collection(db, 'users', uid, 'savedJobs'));
  return snapshot.docs.map((savedJob) => savedJob.id);
}

export function saveJobState(uid, jobId, isSaved) {
  const savedJobRef = doc(db, 'users', uid, 'savedJobs', jobId);
  return isSaved
    ? setDoc(savedJobRef, { jobId, savedAt: serverTimestamp() })
    : deleteDoc(savedJobRef);
}

export async function loadApplications(uid) {
  const snapshot = await getDocs(collection(db, 'users', uid, 'applications'));
  return snapshot.docs
    .map((application) => ({ ...application.data(), id: application.id }))
    .sort((left, right) => (right.date || '').localeCompare(left.date || ''));
}

export function saveApplication(uid, application) {
  return setDoc(doc(db, 'users', uid, 'applications', application.id), {
    ...application,
    createdAt: serverTimestamp(),
  });
}

export function watchJobs(onJobs, onError) {
  return onSnapshot(collection(db, 'jobs'), (snapshot) => {
    const records = snapshot.docs.map((jobDocument) => ({
      ...jobDocument.data(),
      id: jobDocument.id,
    }));
    const textFields = ['title', 'company', 'location', 'workMode', 'category', 'pay', 'kind', 'posted', 'summary'];
    const arrayFields = ['tags', 'requirements', 'preferredSkills'];
    const invalidJob = records.find((job) => textFields.some((field) => typeof job[field] !== 'string' || !job[field].trim())
      || arrayFields.some((field) => !Array.isArray(job[field]))
      || job.match === undefined);
    if (invalidJob) {
      const invalidFields = [
        ...textFields.filter((field) => typeof invalidJob[field] !== 'string' || !invalidJob[field].trim()),
        ...arrayFields.filter((field) => !Array.isArray(invalidJob[field])),
        ...(invalidJob.match === undefined ? ['match'] : []),
      ];
      onError(new Error(`Job "${invalidJob.id}" has missing or invalid fields: ${invalidFields.join(', ')}.`));
      return;
    }
    const invalidInternship = records.find((job) => job.kind === 'Internship'
      && (typeof job.stipend !== 'string'
        || !job.stipend.trim()
        || typeof job.duration !== 'string'
        || !job.duration.trim()
        || !Number.isFinite(job.durationWeeks)
        || typeof job.certificate !== 'boolean'));
    if (invalidInternship) {
      onError(new Error(`Internship "${invalidInternship.id}" must include stipend, duration, durationWeeks, and certificate.`));
      return;
    }
    onJobs(records);
  }, onError);
}
