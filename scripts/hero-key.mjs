// Shared by the build script and the article page, so both agree on file names.
export const HERO_WIDTHS = [480, 720, 960, 1440];
/** @param {string} src */
export const heroKey = (src) => (/unsplash\.com\/(photo-[\w-]+)/.exec(src)?.[1] ?? src.replace(/^.*\//, '').replace(/\.\w+$/, '')).toLowerCase();
