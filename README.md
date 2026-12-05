# Plant guide

A responsive Hebrew plant guide for Israeli gardens and balconies. Built with HTML, CSS, and JavaScript; no dependencies or build step.

The app initially shows all plants. Choose Trees, Shrubs, Plants, Flowers, Climbing plants, or Spreading and trailing plants to filter the collection and reveal lighting filters. Switching types clears the lighting selections; Clear all shows the whole collection again. Search and result sorting remain available. Select a plant to view its details.

On phones (up to 720px wide), the same app automatically uses swipeable filter rows, a sticky search field, a two-column plant grid, larger touch targets, and a bottom-sheet plant details view. No separate mobile URL or installation is required.

## Run

Requires Node.js 20 or later.

```sh
npm start
```

Open http://127.0.0.1:5173. To use another port, set the `PORT` environment variable before starting.

```sh
npm test
```

## Plant collection

Use **יצירת כרטיס** to add a plant or tree, **עריכה** to change a card, or **מחיקה** to delete it after confirmation. Deleting a custom card removes its saved details; deleting a catalog card hides it in this browser without changing the source collection. Clearing site data restores deleted catalog cards. Deletion does not remove uploaded image files. Only the name is required; all other fields, including type and a local image, are optional. Select a JPG, PNG, GIF, or WebP file up to 5 MB; the local server saves a copy in `images/uploads` and displays it on the card. Use images you own or are licensed to use. When editing, the existing photo is retained unless you remove it or choose a replacement. Replaced and removed uploaded files remain in the images folder. Cards without a type appear in the unfiltered guide and search results, but not under a specific type. Missing details are omitted. Created cards and edits to catalog cards are stored in the current browser on the current device, not in a shared database; clearing site data removes them but not uploaded image files. Existing cards with HTTPS images remain supported.

The catalog contains 42 plants from the supplied list in `plants.js`. Entries preserve the supplied descriptions, precise lighting, flowering periods and colors, growth types, and notes. Unknown details remain empty; no photos or watering levels were inferred. The type and lighting tags are used for filtering, while the original lighting text is shown in the details. Previous dummy catalog entries are no longer displayed; edits to them remain in browser storage, and user-created cards are preserved. Tag definitions and filter groups are in the same file. The selected type and lighting show their explanations in a compact list below the controls. Tap a type name or radio to choose it; tap a lighting name or checkbox to select or deselect it. Removing a lighting chip also removes its explanation. Updates are announced to screen readers.

Search matches names, descriptions, lighting, flower colors, growth types, and tags within the chosen type, or the whole collection if no type is selected. Supplied English and botanical names can also be searched. All selected lighting filters must match. Sorting supports recommended order, Hebrew plant name, and watering level.

Lighting includes direct sunlight, partial shade, bright shade, and shaded (מוצל). Shaded is a separate tag from bright shade; plants suited to both can have both tags.

Plant types use the `trees`, `shrubs`, `plants`, `flowers`, `climbers`, and `spreading` tags. Entries can appear in multiple appropriate categories, but visitors choose one category at a time. Plants is the general foliage/herb category; Flowers includes flowering plants, not just herbaceous flowers. Spreading and trailing plants includes the supplied Plectranthus Roy Gold and Vinca major; choose this type when creating or editing other suitable cards. Growing-space and other traits remain as plant information, not selectable filters.

The collection is not a complete horticultural reference. Watering levels are relative, not schedules. Review plant identification and growing advice before publishing. Google Fonts and any existing external images require an internet connection; system fonts and labeled image placeholders are used if those resources fail.

The supplied flowering periods appear on the card and in the details view. These are approximate seasonal periods, not exact bloom lengths or guarantees; variety, location, and growing conditions affect timing.

## Plant photos

The supplied catalog has no photos. Uploaded card images are stored in `images/uploads`. A multi-photo gallery is not wired up yet.

This version has no database or user accounts. Browser-created cards are local to the creator and are not published to other users. The included server binds only to localhost. Local image uploads require this Node.js server and a writable `images` folder; they do not work on static hosting.
