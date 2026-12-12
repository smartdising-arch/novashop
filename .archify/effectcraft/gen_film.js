const fs=require('fs');global.window={};require('/home/user/novashop/assets/data.js');
const mods=window.NOVA_MODULES.map(m=>({id:m.id,color:m.color,isNew:!!m.isNew,name:m.name[0],tag:m.tag[0],subs:m.subs.map(s=>[s[1][0],s[2][0]])}));
const jsx=`var MODS=${JSON.stringify(mods)};
`+fs.readFileSync('film_body.jsx','utf8');
fs.writeFileSync('film.jsx',jsx);
