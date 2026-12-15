r=require('fs');f=r.readdirSync('/input')[0];
r.writeFileSync('/output/'+f.slice(0,-2)+'out',`${r.readFileSync('/input/'+f)}`.replace(/\d+\n|(\w)\1*/g,(a,b)=>b?a.length+b:''))