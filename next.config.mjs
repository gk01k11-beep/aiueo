/** @type {import('next').NextConfig} */
const nextConfig = {
    // serverExternalPackages だけを使うのが正解です
    serverExternalPackages: ['puppeteer-core', '@sparticuz/chromium'],
};
export default nextConfig;
