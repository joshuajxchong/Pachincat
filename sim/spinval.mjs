import fs from 'fs';
const html = fs.readFileSync(process.argv[2],'utf8');
new Function(html.split('<script id="core">')[1].split('</script>')[0])();
const {makeGame, update} = globalThis.PK;
// value of one free spin = everything CATPOT rounds and Fever add over normal play, shared between the normal spins
// seeds and balls per seed can be set to split a long run: node spinval.mjs index.html 11,22 20000
const seeds = (process.argv[3] || '11,22,33,44,55,66').split(',').map(Number), N = +process.argv[4] || 20000;
let spins=0, bonusPaid=0, bonusFired=0, paid=0, fired=0;
for (const seed of seeds){
  const g = makeGame(seed); g.balls = 1e9; let t=0, next=0, prev=null;
  while (g.stats.fired < N){ t+=1/60; if (t>next){ g.queue.push(Math.random()); next=t+1/6; }
    const p0=g.stats.paid, f0=g.stats.fired, fever=g.fever>0, bonus=!!g.jackpot||fever;
    update(g,1/60,8); g.log.length=0;
    if (g.spinning && g.spinning!==prev && !fever) spins++;   // counted when the reels start, so balls that land while the queue is full don't count
    prev = g.spinning;
    const dp=g.stats.paid-p0, df=g.stats.fired-f0;
    if (bonus){ bonusPaid += dp; bonusFired += df; } else { paid += dp; fired += df; } }
}
const base = paid/fired;
console.log({spins, normalReturn: base.toFixed(2), ballsPerSpin: ((bonusPaid - base*bonusFired)/spins).toFixed(1)});
