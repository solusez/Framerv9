/** Asset helpers — images/videos are served from the original Framer CDN so the
 *  clone renders byte-identical media to the source site. */
const IMG = "https://framerusercontent.com/images";
const ASSET = "https://framerusercontent.com/assets";

export const img = (file: string) => `${IMG}/${file}`;
export const vid = (file: string) => `${ASSET}/${file}`;
