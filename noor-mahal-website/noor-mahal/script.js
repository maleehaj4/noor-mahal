document.querySelector('.lights').innerHTML='<i></i>'.repeat(48);
for(let i=0;i<18;i++){const p=document.createElement('i');p.className='petal';p.setAttribute('aria-hidden','true');p.style.left=Math.random()*94+'%';p.style.animationDuration=7+Math.random()*8+'s';p.style.animationDelay=-Math.random()*14+'s';document.body.append(p)}
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();document.getElementById('done').textContent='This is a demo, so nothing was sent. The live site would send your request to the boutique.'});
