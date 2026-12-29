const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../assets/app.js'),'utf8');
const {bounds,budget,decide}=Function(source.slice(source.indexOf('function bounds('),source.indexOf('function renderBodeBoundsSvg('))+';return {bounds,budget,decide}')();
let states=0, checks=0, pass=0, money=0, feasible=0, same=0;
for(let a=0;a<=8;a++)for(let b=0;b<=8-a;b++)for(let c=0;c<=8;c++)for(let d=0;d<=8-c;d++){
 const got=bounds({oldNo:a,oldYes:b,newYes:c,newNo:d});
 const gaps=[];
 for(let x=0;x<=8-a-b;x++)for(let y=0;y<=8-c-d;y++)gaps.push((24+c+y-20-b-x)*2.5);
 const lo=Math.min(...gaps), hi=Math.max(...gaps);
 assert.deepEqual([got.dMin,got.dMax,got.dErr],[lo,hi,lo-2.5]);
 states++;
 for(let j=0;j<=20;j++){
  const ok=gaps.every(g=>g-2.5>j/2);
  assert.equal(decide(got.dErr,j/2,28000000,0),ok?'review':'trace');
  checks++;pass+=Number(ok);
 }
 if(a+b===3&&c+d===3&&got.dErr>0)same++;
}
for(let fee=150000;fee<=500000;fee+=5000)for(let visit=250000;visit<=1000000;visit+=25000)for(let fare=0;fare<=300000;fare+=5000)for(let payers=1;payers<=40;payers++){
 const got=budget({fee,visit,fare,payers});
 let balance=28000000-6000000-6000000-2000000-8*visit-40*fee;
 assert.equal(got.combined,28000000-balance+fare*payers);
 assert.equal(got.maxFee,fee+balance/40);
 assert.equal(got.schoolSpend,28000000-balance);
 assert.equal(got.familySpend,fare*payers);
 assert.equal(decide(2.5,0,got.schoolSpend,got.familySpend),balance<0?'funds':fare>0?'access':'review');
 feasible+=Number(balance>=0);money++;
}
assert.equal(states,2025);assert.equal(same,1);
console.log({states,checks,pass,same,money,feasible});
