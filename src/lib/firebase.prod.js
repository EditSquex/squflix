import Firebase from 'firebase/app';
import 'firebase/firestore';
import 'firebase/auth';
import { seriesData, filmsData } from '../fixtures/localData';

const config = {
  apiKey: '',
  authDomain: '',
  databaseURL: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

let firebase;

if (!config.apiKey) {
  console.log('Firebase apiKey is empty. Falling back to Mock Firebase implementation.');
  firebase = {
    auth: () => ({
      currentUser: JSON.parse(localStorage.getItem('authUser')) || null,
      onAuthStateChanged: (callback) => {
        const user = JSON.parse(localStorage.getItem('authUser')) || null;
        // Fire asynchronously to simulate network
        const timer = setTimeout(() => callback(user), 50);
        return () => clearTimeout(timer);
      },
      signInWithEmailAndPassword: (email, password) => {
        return new Promise((resolve) => {
          const user = {
            uid: 'mock-uid-12345',
            email,
            displayName: email.split('@')[0] || 'User',
            photoURL: '1',
            updateProfile(profile) {
              return new Promise((resolveProfile) => {
                if (profile.displayName) this.displayName = profile.displayName;
                if (profile.photoURL) this.photoURL = profile.photoURL;
                localStorage.setItem('authUser', JSON.stringify(this));
                resolveProfile();
              });
            }
          };
          localStorage.setItem('authUser', JSON.stringify(user));
          resolve({ user });
        });
      },
      createUserWithEmailAndPassword: (email, password) => {
        return new Promise((resolve) => {
          const user = {
            uid: 'mock-uid-12345',
            email,
            displayName: email.split('@')[0] || 'User',
            photoURL: '1',
            updateProfile(profile) {
              return new Promise((resolveProfile) => {
                if (profile.displayName) this.displayName = profile.displayName;
                if (profile.photoURL) this.photoURL = profile.photoURL;
                localStorage.setItem('authUser', JSON.stringify(this));
                resolveProfile();
              });
            }
          };
          localStorage.setItem('authUser', JSON.stringify(user));
          resolve({ user });
        });
      },
      signOut: () => {
        return new Promise((resolve) => {
          localStorage.removeItem('authUser');
          resolve();
          // Force a state refresh
          window.location.reload();
        });
      },
    }),
    firestore: () => ({
      collection: (name) => ({
        get: () => {
          return new Promise((resolve) => {
            const data = name === 'series' ? seriesData : filmsData;
            const docs = data.map((item) => ({
              id: item.docId,
              data: () => item,
            }));
            resolve({ docs });
          });
        },
        add: (item) => {
          return Promise.resolve(item);
        },
      }),
    }),
    isMock: true,
  };
} else {
  firebase = Firebase.initializeApp(config);
}

export { firebase };

