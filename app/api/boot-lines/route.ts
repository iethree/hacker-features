const POOL = [
  "booting cutieOS v0.1.33 ...",
  "loading h4ck3r_kit.tar.gz ... ok",
  "summoning pastel packets ... ok",
  "deploying uwu firewall ... ok",
  "calibrating keyboard goblins ... ok",
  "warming up the cuddle·net ... ok",
  "decrypting plushie.enc ... ok",
  "patching kernel with glitter ... ok",
  "spawning 256 kittens ... ok",
  "stealing admin's heart ... ok",
  "injecting sparkles into stdout ... ok",
  "mounting /dev/heart ... ok",
  "negotiating TLS (tender loving socket) ... ok",
  "brewing matcha.sh ... ok",
  "compiling vibes.rs ... ok",
  "scanning for cute vulnerabilities ... ok",
  "rerouting pings through the moon ... ok",
];

function sample<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const countParam = Number(url.searchParams.get("count"));
  const count =
    Number.isFinite(countParam) && countParam > 0
      ? Math.min(Math.floor(countParam), POOL.length)
      : 4;

  const lines = sample(POOL, count).map((l) => `> ${l}`);
  lines.push("> status: ready to be l33t ♡");

  return Response.json({ lines });
}
