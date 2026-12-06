export const MOVIE_LIST_TAG_PREFIX = "movie-library/list/";

export function movieListTag(name: string): string {
  return `${MOVIE_LIST_TAG_PREFIX}${name.trim().toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "")}`;
}

export function movieListLabel(tag: string): string {
  return tag.slice(MOVIE_LIST_TAG_PREFIX.length).split("-").filter(Boolean).map(word => word.slice(0, 1).toLocaleUpperCase() + word.slice(1)).join(" ");
}

export function canonicalMovieListName(tag: string, names: string[]): string {
  return names.find(name => movieListTag(name) === tag.toLocaleLowerCase()) ?? movieListLabel(tag);
}

export function renameMovieListTag(tags: string[], oldTag: string, newTag: string): string[] {
  return tags.map(tag => tag.toLocaleLowerCase() === oldTag.toLocaleLowerCase() ? newTag : tag);
}

export function removeMovieListTag(tags: string[], target: string): string[] {
  return tags.filter(tag => tag.toLocaleLowerCase() !== target.toLocaleLowerCase());
}
