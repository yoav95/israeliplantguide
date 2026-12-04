# Plant guide

A responsive Hebrew plant guide for Israeli gardens and balconies. Built with HTML, CSS, and JavaScript; no dependencies or build step.

The app initially shows all plants. Choose Trees, Shrubs, Plants, Flowers, or Climbing plants to filter the collection and reveal lighting filters. Switching types clears the lighting selections; Clear all shows the whole collection again. Search and result sorting remain available. Select a plant to view its details.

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

Use **יצירת כרטיס** to add a plant or tree, or **עריכה** on a card to change an existing sample or custom plant. Only the name is required; all other fields, including type and a local image, are optional. Select a JPG, PNG, GIF, or WebP file up to 5 MB; the local server saves a copy in `images/uploads` and displays it on the card. Use images you own or are licensed to use. When editing, the existing photo is retained unless you remove it or choose a replacement. Replaced and removed uploaded files remain in the images folder. Cards without a type appear in the unfiltered guide and search results, but not under a specific type. Missing details are omitted, and cards without a watering level sort after those with one. Created cards and edits to sample cards are stored in the current browser on the current device, not in a shared database; clearing site data removes them but not uploaded image files. Existing cards with HTTPS images remain supported. The editor does not delete cards.

Edit `plants.js` to add or update sample plants for all visitors. Existing sample and saved cards retain their bilingual data for compatibility, but the interface and new card editor are Hebrew only. Tag definitions and filter groups are in the same file. The selected type and lighting show their explanations in a compact list below the controls. Tap a type name or radio to choose it; tap a lighting name or checkbox to select or deselect it. Removing a lighting chip also removes its explanation. Updates are announced to screen readers.

Search matches names, descriptions, and tags within the chosen type, or the whole collection if no type is selected. Existing English data can still be searched. All selected lighting filters must match. Sorting supports recommended order, Hebrew plant name, and watering level.

Lighting includes direct sunlight, partial shade, bright shade, and shaded (מוצל). Shaded is a separate tag from bright shade; plants suited to both can have both tags.

Plant types use the `trees`, `shrubs`, `plants`, `flowers`, and `climbers` tags. Entries can appear in multiple appropriate categories, but visitors choose one category at a time. Plants is the general foliage/herb category; Flowers includes flowering plants, not just herbaceous flowers. Olive, lemon, and carob are sample trees, and rosemary is a sample shrub. Climbing plants includes bougainvillea, jasmine, monstera, and pothos; provide suitable support when growing them upward. Growing-space and other traits remain as plant information, not selectable filters.

The collection is illustrative, not a complete horticultural reference. Photos are illustrative and may not show the exact species or cultivar. Watering levels are relative, not schedules. Review plant identification and growing advice before publishing. Google Fonts and Unsplash images require an internet connection; system fonts and labeled image placeholders are used if those resources fail.

Each plant's bilingual `flowering` field describes its typical flowering season in Israel. It appears on the card and in the details view. These are approximate seasonal periods, not exact bloom lengths or guarantees; variety, location, and growing conditions affect timing. Plants that rarely flower indoors are labeled accordingly.

## Future plant photos

The `images` folder contains subfolders for some sample plants, named after their stable IDs (for example, `images/rosemary`). Create folders for additional plants as needed and store multiple photos in each, such as `01.jpg`, `02.jpg`, and `03.jpg`. Use photos you own or are licensed to use.

The sample-plant folders are prepared for future use only; sample cards still display external photos. Uploaded card images are stored separately in `images/uploads`. A multi-photo gallery is not wired up yet.

This version has no database or user accounts. Browser-created cards are local to the creator and are not published to other users. The included server binds only to localhost. Local image uploads require this Node.js server and a writable `images` folder; they do not work on static hosting.
