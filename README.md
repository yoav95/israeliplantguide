# Plant guide

A Hebrew plant guide for Israeli gardens and balconies. The frontend is static HTML, CSS, and JavaScript on Firebase Hosting's free Spark plan. Catalog data and the original photos live in this GitHub repository. Photos added through the hosted editor are stored in Cloud Firestore, which the Spark plan includes. There is no Cloud Function, Firebase Storage, GitHub token, or billing requirement.

## Local development

Requires Node.js 22 or later.

```sh
npm start
```

Open http://127.0.0.1:5173. In local development, edits are saved in that browser's local storage and images are written to `images/uploads`. Open http://localhost:5173/?firebase=1 to use Google sign-in and store images in Firebase instead; the choice lasts for that browser tab (`?firebase=0` turns it off). `localhost` must be an authorized domain in Firebase Authentication.

```sh
npm test
```

## Firebase setup

1. The public Web app configuration for `plants-guide-174e4` is in `firebase-config.js`.
2. In Firebase Authentication, enable Google sign-in and add `plants-guide-174e4.web.app` and `plants-guide-174e4.firebaseapp.com` to Authorized domains.
3. In Firestore Database, create the `(default)` database in Native mode (production rules). This is required for image uploads.
4. Sign in and deploy Hosting and the Firestore security rules:

```sh
firebase login
firebase deploy --only hosting,firestore:rules --project plants-guide-174e4
```

Anyone can browse the published guide. Google sign-in shows draft-editing controls only for verified accounts `yoav.amenou@gmail.com` and `amenou@gmail.com`. For the catalog this is a client-side convenience, not a security boundary: browser edits cannot change the published repository. Image uploads are enforced by `firestore.rules`, whose email list must match `auth.js`. Publishing requires your GitHub and Firebase CLI credentials. Plant data and photos are public website content.

Localhost allows editing without sign-in; `?firebase=1` enables Google sign-in locally for testing. Google sign-in requires internet access. Hosting and Authentication remain subject to Firebase's free-tier quotas.

## Editing and manual publishing

1. Sign in on the hosted guide, then create, edit, or delete cards. These are **drafts saved only in that browser and device**, not automatic updates for other visitors. Clearing browser storage removes unpublished drafts.
2. To add or change a photo, choose a file or paste an `https://` image link in the editor, then save. The image is resized in the browser to at most 1280 pixels and 400 KB, converted to a still JPEG, and uploaded to Firestore. A link is copied, not hotlinked; sites that block cross-origin downloads are refused, so save such an image and upload it as a file. The link field also accepts a repository path such as `/images/my-plant.jpg`.
3. Click **ייצוא האוסף לפרסום** on the guide in the browser where you edited. Replace the repository's `plants.json` with the downloaded file. The export includes additions, edits, and deletions; all photo references must be Firebase images or repository-local paths.
   Published photo links come from `plants.json`. Uploading a photo file alone does not link it to a published card; browser-local photo selections must also be exported into the catalog.
4. Commit and push the updated catalog and any new photos to `https://github.com/yoav95/israeliplantguide`, then deploy:

```sh
firebase deploy --only hosting --project plants-guide-174e4
```

Visitors see the updated catalog after deployment and refreshing. Catalog JSON and JavaScript revalidate on reload. When upgrading from an older cached version, use Ctrl+F5 once. Existing photos are retained when cards are changed or deleted, because the published catalog may still use them; remove unused ones from the `images` collection in the Firebase console. No GitHub Actions secret or automatic deployment is needed. Drafts are separate per browser and remain there after publishing; use a signed-out or private window to check the published catalog.

## Plant collection

`plants.json` is the source of truth for the catalog and user-created cards. `plants.js` supplies tag definitions, filters, and search behavior. Only the name is required when creating a card. Photos are JPG, PNG, GIF, or WebP up to 20 MB before automatic resizing. Firestore's free tier allows 50,000 document reads a day; each Firebase photo uses one read per browser, which then caches it.
The guide and editor load the catalog with an ordinary JSON request rather than JSON module import attributes, which older mobile browsers cannot parse. Loading failures display a message instead of silently leaving the catalog empty.

Choose a plant type to reveal lighting filters. All selected lighting filters must match. Search matches names, descriptions, lighting, flower colors, growth types, and tags. Missing plant details are omitted; supplied English and botanical names are searchable.

On phones, filters wrap into visible rows, the search field stays near the top while scrolling, and cards display in two columns. Plant details use a bottom-sheet dialog.

The collection is not a complete horticultural reference. Watering levels are relative, not schedules. Review plant identification and growing advice before publishing. Google Fonts and the Google sign-in SDK require an internet connection.
