import{readFileSync as r,writeFileSync as w,readdirSync as d}from'fs';
let f=d('/input')[0];
w('/output/'+f.slice(0,-2)+'out',r('/input/'+f,'utf8').replace(/\d+\n|(\w)\1*/g,(a,b)=>b?a.length+b:''))
