import fs from 'fs';
const html = fs.readFileSync(process.argv[2],'utf8');
new Function(html.split('<script id="core">')[1].split('</script>')[0])();
const {makeGame, update} = globalThis.PK;
// full game incl. jackpots, mixed powers, tapping ~6 balls/s
const g = makeGame(4242); g.balls = 1e9; let t=0, next=0; const N=+process.argv[3]||6000;
while (g.stats.fired < N) { t+=1/60; if (t>next){ g.queue.push(Math.random()); next=t+1/6; } update(g,1/60,8); g.log.length=0; }
const s=g.stats; console.log(JSON.stringify(s), 'return', (s.paid/s.fired*100).toFixed(0)+'%', 'minutes', (t/60).toFixed(1));
