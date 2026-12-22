import fs from 'fs';
const html = fs.readFileSync(process.argv[2],'utf8');
new Function(html.split('<script id="core">')[1].split('</script>')[0])();
const {makeGame, update} = globalThis.PK;
for (const power of [0,0.5,1]) {
  const g = makeGame(7); g.balls=10; g.queue=[power];
  let out=[];
  for (let f=0; f<600; f++){ update(g,1/60,10); const b=g.w.balls[0]; if(!b){out.push('gone at '+f+' '+JSON.stringify(g.log.map(e=>e.type)));break;} if(f%6==0) out.push(`${b.x.toFixed(0)},${b.y.toFixed(0)}`); }
  console.log(power, out.join(' '));
}
