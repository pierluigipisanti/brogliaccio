// riproduce la logica di importJSON: merge multi-file + dedup + sort
function rowKey(r){return [r.data||'',r.ora||'',(r.ente||'').trim().toLowerCase(),(r.desc||'').trim().toLowerCase(),(r.note||'').trim().toLowerCase(),r.in?'1':'0',r.out?'1':'0'].join('|');}
function isBlank(r){return !(r.ente||'').trim()&&!(r.desc||'').trim()&&!(r.note||'').trim()&&!r.in&&!r.out;}

// 3 postazioni; P1 e P2 hanno una riga IDENTICA (stesso evento sentito da entrambe)
const P1={operatore:'Radio1',rows:[{data:'2025-04-01',ora:'09:00',in:true,ente:'VVF',desc:'arrivo squadra',note:''},
                                    {data:'2025-04-01',ora:'12:30',out:true,ente:'118',desc:'rientro',note:''}]};
const P2={operatore:'Radio2',rows:[{data:'2025-04-01',ora:'09:00',in:true,ente:'VVF',desc:'arrivo squadra',note:''}, // dup di P1
                                    {data:'2025-04-01',ora:'10:15',in:true,ente:'CRI',desc:'PMA operativo',note:''}]};
const P3={operatore:'Radio3',rows:[{data:'2025-04-01',ora:'08:45',in:true,ente:'PC',desc:'apertura sala',note:''}]};

// coordinatore parte da foglio con 5 righe vuote -> filtrate
let existing=[{},{},{},{},{}].map(()=>({data:'2025-04-01',ora:'',in:false,out:false,ente:'',desc:'',note:''}))
                 .filter(r=>!isBlank(r));
const seen=new Set(existing.map(rowKey)); let added=0,dup=0;
for(const src of [P1,P2,P3]) for(const r of src.rows){const k=rowKey(r); if(seen.has(k)){dup++;continue;} seen.add(k); existing.push(r); added++;}
existing.sort((a,b)=>(a.data+a.ora).localeCompare(b.data+b.ora));

console.log('righe vuote iniziali scartate: 5');
console.log('aggiunte:',added,' duplicati ignorati:',dup);
console.log('report unico ordinato:');
existing.forEach(r=>console.log('  '+r.ora+' '+(r.in?'>':r.out?'<':' ')+' '+r.ente.padEnd(4)+' '+r.desc));
const ok = added===4 && dup===1 && existing.length===4 && existing[0].ora==='08:45';
console.log(ok?'\nOK ✅ merge+dedup+sort corretti':'\nFALLITO ❌');
process.exit(ok?0:1);
