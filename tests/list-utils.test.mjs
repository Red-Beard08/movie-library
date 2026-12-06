import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";

const result = await build({ entryPoints: ["src/list-utils.ts"], bundle: true, format: "esm", write: false });
const source = Buffer.from(result.outputFiles[0].contents).toString("base64");
const lists = await import(`data:text/javascript;base64,${source}`);

test("list names become portable, stable Obsidian tags", () => {
  assert.equal(lists.movieListTag("Family favorites"), "movie-library/list/family-favorites");
  assert.equal(lists.movieListTag("  Sci-Fi & Fantasy  "), "movie-library/list/sci-fi-fantasy");
});

test("registry preserves exact list names while legacy tags stay readable", () => {
  assert.equal(lists.canonicalMovieListName("movie-library/list/family-favorites", ["Family Favourites", "Family favorites"]), "Family favorites");
  assert.equal(lists.canonicalMovieListName("movie-library/list/date-night", []), "Date Night");
});

test("renaming a list tag preserves unrelated tags", () => {
  assert.deepEqual(lists.renameMovieListTag(["favorite", "movie-library/list/date-night", "drama"], "movie-library/list/date-night", "movie-library/list/family-night"), ["favorite", "movie-library/list/family-night", "drama"]);
});

test("removing a list only removes that list membership", () => {
  assert.deepEqual(lists.removeMovieListTag(["favorite", "movie-library/list/date-night", "movie-library/list/family-night"], "movie-library/list/date-night"), ["favorite", "movie-library/list/family-night"]);
});
