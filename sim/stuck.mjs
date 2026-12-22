import fs from 'fs';
const html = fs.readFileSync(process.argv[2],'utf8');
new Function(html.split('<script id="core">')[1].split('</script>')[0])();
const {makeGame, update} = globalThis.PK;
for (const power of [0, 0.25]) {
  const g = makeGame(99); g.power = power; g.balls = 1e9;
  for (let f=0; f<60*60; f++){ if (g.stats.fired<300 && !g.queue.length) g.queue.push(power); update(g,1/60,10); g.log.length=0; }
  console.log(power, g.w.balls.length, g.w.balls.slice(0,20).map(b=>`${b.x.toFixed(0)},${b.y.toFixed(0)} v${Math.hypot(b.vx,b.vy).toFixed(0)}`).join(' | '));
}
