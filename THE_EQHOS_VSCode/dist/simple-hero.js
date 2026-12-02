const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href='./simple-hero.css';document.head.append(sheet);
document.querySelector('.hero-title').innerHTML='<span>THE</span> <strong>EQHOS</strong>';
document.querySelector('.hero-caption').innerHTML='BOTANICAL WEARABLE ART · EST. 2026';
const controls=document.createElement('div');controls.className='simple-controls';controls.innerHTML='<button type="button" data-simple="print" aria-pressed="false">Ecoprint</button>';
document.querySelector('.hero .section-inner').append(controls);
controls.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelector(`[data-mode="${b.dataset.simple}"]`).click();controls.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});
function sync(){const locked=document.querySelector('#lock').getAttribute('aria-pressed')==='true';document.querySelector('#lock-text').textContent=locked?'Kembali scroll':'Tap to lock';document.querySelector('#lock-hint').textContent=locked?'Geser kaos untuk memutar':'Kunci untuk memutar kaos';}
new MutationObserver(sync).observe(document.querySelector('#lock'),{attributes:true,attributeFilter:['aria-pressed']});sync();
setTimeout(()=>{controls.querySelector('[data-simple="print"]').click();if(!document.body.classList.contains('theme-light'))document.querySelector('#theme-toggle')?.click();},0);
