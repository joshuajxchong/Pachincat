import fs from 'fs';
const html = fs.readFileSync(process.argv[2],'utf8');
const core = html.split('<script id="core">')[1].split('</script>')[0];
new Function(core)();
const {makeGame, update} = globalThis.PK;
for (const power of (process.argv[3]||"0,0.25,0.55,0.8,1").split(",").map(Number)) {
  const g = makeGame(12345); g.power = power; g.balls = 1e9;
  let t = 0; const N = 1200; let maxBalls = 0;
  while (g.stats.fired < N || g.w.balls.length) { if (g.stats.fired < N && !g.queue.length) g.queue.push(power); update(g, 1/60, 10); t += 1/60; maxBalls = Math.max(maxBalls, g.w.balls.length); g.log.length=0; if (t > 3000) break; }
  const s = g.stats;
  console.log(`power ${power}: fired ${s.fired} start ${(s.start/s.fired*100).toFixed(1)}% side ${(s.side/s.fired*100).toFixed(1)}% mouse ${(s.mouse/s.fired*100).toFixed(1)}% drain ${(s.drain/s.fired*100).toFixed(1)}% fouls ${s.fired-s.start-s.side-s.drain} jackpots ${s.jackpots} paid ${s.paid} return ${(s.paid/s.fired*100).toFixed(0)}% maxLive ${maxBalls} simTime ${t.toFixed(0)}s`);
}
