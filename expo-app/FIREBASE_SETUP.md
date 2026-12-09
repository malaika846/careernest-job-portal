# Firebase setup

1. In Firebase Console, enable **Authentication → Email/Password** and create a
   Cloud Firestore database.
2. From this directory, deploy `firestore.rules` to the `careernest-48e83`
   project:

   ```sh
   npx firebase-tools deploy --only firestore:rules --project careernest-48e83
   ```

3. Add public role documents to the top-level `jobs` collection. Each document
   needs `title`, `company`, `location`, `workMode`, `category`, `pay`, `kind`,
   `tags` (array), `match`, `posted`, `summary`, `requirements` (array), and
   `preferredSkills` (array). Internship documents also need `stipend`,
   `duration`, `durationWeeks` (number), and `certificate` (boolean).

Profiles are stored at `users/{uid}`. Saved jobs and applications are stored in
the user's `savedJobs` and `applications` subcollections. Firestore rules allow
users to access only their own account data; only users with the Firebase
`admin` custom claim can write job documents.
