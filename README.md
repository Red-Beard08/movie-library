# Movie Library

Movie Library is a Markdown-first Obsidian plugin for tracking movies and series. It keeps all new data beneath one configurable root, defaults to `Movie Library`, and does not alter existing media folders.

## Use

Open **Movie Library: Open dashboard**. Use **Look up media** when an optional OMDb key is configured, or **Manual entry** at any time. The dashboard provides an artwork gallery, filters, personal tracking, family guidance, and a rule-based **What should we watch?** picker.

Each note stores a remote poster URL but never downloads image files. A missing or offline poster falls back to a local placeholder. OMDb is optional; without a key, manual entry and every local dashboard feature continue to work.

## Custom lists

The built-in Watchlist and Favorites remain separate from custom lists. Use **Manage lists** on the dashboard (or the **Movie Library: Manage movie lists** command) to create, rename, and remove lists such as `Family favorites`, `Date night`, or `World War II`. Assign titles with the **Lists** button on a movie card or the list checkboxes when adding or editing media. Movie Library stores each membership as a standard Markdown tag (for example `#movie-library/list/family-favorites`) and keeps exact list names in a `Movie Lists.md` registry note under the configured library root. Renaming updates the matching tag on every title; removing a list clears only that membership, never the movie notes. The tags remain portable, searchable, and visible in Obsidian's native tag tools.

## Optional Plex sync

Movie Library can make a one-way import from Plex. Configure the Plex server URL and token in **Settings**, choose the movie and series libraries to include, then use **Sync now** (or the **Movie Library: Sync from Plex** command). The sync creates or updates Markdown records for titles available in Plex and brings across watched state, last-watched date, Plex user rating when present, metadata, and a token-free artwork path.

Plex never becomes the source for your watchlist, favorite/owned flags, family guide, or personal notes. The token is stored in Obsidian's local plugin settings; it is not written into notes. For iOS, the configured server URL must be a LAN address your phone can reach—`localhost` only works on the computer running Plex.

## Family guide

Each note includes a household-managed family decision, suggested age, five content-concern levels, notes, and discussion prompts. The **Guide** button opens the applicable IMDb Parents Guide in your browser when an IMDb ID exists. Movie Library does not scrape or copy parental-guide content.

## Privacy and limits

Records are ordinary Markdown notes. Plugin settings, including an optional OMDb key, are stored locally by Obsidian and are not encrypted by this plugin. External lookup, poster display, and research links require a network connection.

## Development

Run `npm install`, then `npm test`. Copy `main.js`, `manifest.json`, and `styles.css` into `.obsidian/plugins/movie-library/` to install manually.
