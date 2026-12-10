// Tells Bing, Yandex and other IndexNow engines that pages changed.
// Run after a deploy: node scripts/indexnow.mjs (all sitemap pages)
// or node scripts/indexnow.mjs https://koalastudios.ca/blog/new-post
const host = "koalastudios.ca";
const key = "71f160c048c6df6c03f546e77e107a47";
let urls = process.argv.slice(2);
if (urls.length === 0) {
  const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} for ${urls.length} URLs`);
