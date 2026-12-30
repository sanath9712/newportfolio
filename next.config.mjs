// PREVIEW=1 builds a plain static copy into out/. Netlify uses the normal build.
/** @type {import('next').NextConfig} */
export default process.env.PREVIEW
  ? { output: "export", images: { unoptimized: true } }
  : {};
