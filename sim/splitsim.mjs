import fs from 'fs';
const html = fs.readFileSync(process.argv[2],'utf8');
new Function(html.split('<script id="core">')[1].split('</script>')[0])();
const {makeGame, update, R, C} = globalThis.PK;
for (const pw of [0,0.5,1]){
  const g = makeGame(5); g.balls=1e6; g.buffs.split = 10; let out=0, maxLive=0, splits=0;
  for (let f=0; f<60*25; f++){ if (g.stats.fired<10 && !g.queue.length) g.queue.push(pw); update(g,1/60,10); maxLive=Math.max(maxLive,g.w.balls.length);
    for (const e of g.log) if (e.type==='split') splits++; g.log.length=0;
    for (const b of g.w.balls) if (Math.hypot(b.x-C.x,b.y-C.y) > R+3 && b.y<250) out++; }
  console.log('power',pw,'splits',splits,'maxLive',maxLive,'outside-rail frames',out,'left',g.w.balls.length, JSON.stringify(g.stats));
}
