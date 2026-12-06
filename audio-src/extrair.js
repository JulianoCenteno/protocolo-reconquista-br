const fs=require('fs');global.window=globalThis;
eval(fs.readFileSync(__dirname+'/../app/content-core.js','utf8'));
const limpa=h=>h.replace(/<li>/g,'\n').replace(/<\/(p|h3|li|ol|ul|blockquote)>/g,'\n').replace(/<h3>/g,'\n').replace(/<[^>]+>/g,'')
 .replace(/&nbsp;/g,' ').replace(/&amp;/g,'e').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,'').replace(/\n{2,}/g,'\n').trim();
const nums=['','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez'];
const pont=t=>t.split('\n').map(l=>l.trim()).map(l=>l&&!/[.!?:…"”)]$/.test(l)?l+'.':l).join('\n');
CONTENT.modules.filter(m=>m.product==='core').forEach((m,i)=>{
 let t=`Módulo ${nums[i+1]}. ${m.title.replace(/:/g,'.')}.\n\n`;
 m.lessons.forEach(l=>{t+=`${l.title.replace(/:/g,'.')}.\n${limpa(l.body)}\n\n`});
 t=pont(t).replace(/\.\./g,'.').trim();
 fs.writeFileSync(`${__dirname}/${m.id}.txt`,t);console.log(m.id,t.length);
});
