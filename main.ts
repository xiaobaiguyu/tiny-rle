f=require('fs');({MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env);n=f.readdirSync(i)[0]
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',f.readFileSync(i+'/'+n,'utf8').match(/[A-Z]+/g).map(l=>l.replace(/(.)\1*/g,m=>m.length+m[0])).join(`
`))
