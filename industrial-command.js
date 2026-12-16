/* Compact first-screen controls mirror the existing simulator. */
(() => {
 const root=document.documentElement;if(root.dataset.layout!=='command')return;
 const quick=document.querySelector('#command-quick'),menu=document.querySelector('#command-menu'),toggle=document.querySelector('.command-menu-toggle'),copy=document.querySelector('#command-copy'),status=document.querySelector('#command-copy-status');
 const mainForm=document.querySelector('#task-controls');const btns=[...quick.querySelectorAll('[data-quick-name]')];
 const code=window.getFindarParticipantCode();document.querySelector('#command-code').textContent=code;
 const lang=()=>root.lang;
 const messages={ru:['Код скопирован','Выделите и скопируйте код'],en:['Code copied','Select and copy the code'],kk:['Код көшірілді','Кодты белгілеп көшіріңіз'],fi:['Koodi kopioitu','Valitse ja kopioi koodi']};
 const sync=()=>{btns.forEach(b=>{const value=mainForm.querySelector('input[name="'+b.dataset.quickName+'"]:checked')?.value;b.setAttribute('aria-pressed',String(value===b.dataset.quickValue))})};
 btns.forEach(b=>b.addEventListener('click',()=>{const input=[...mainForm.querySelectorAll('input')].find(i=>i.name===b.dataset.quickName&&i.value===b.dataset.quickValue);if(input&&!input.checked){input.checked=true;input.dispatchEvent(new Event('change',{bubbles:true}))}sync()}));
 mainForm.addEventListener('change',sync);window.addEventListener('popstate',sync);
 document.addEventListener('findar:languagechange',()=>{sync();status.textContent=''});
 copy.addEventListener('click',async()=>{const m=window.FINDAR_LOCALES?.[lang()]?[text('codeDone'),text('codeManual')]:(messages[lang()]||messages.ru);try{await navigator.clipboard.writeText(code);status.textContent=m[0]}catch{const range=document.createRange();range.selectNodeContents(document.querySelector('#command-code'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent=m[1]}});
 const close=()=>{toggle.setAttribute('aria-expanded','false');menu.classList.remove('command-open')};
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));menu.classList.toggle('command-open',open)});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));window.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 const media=matchMedia('(max-width:760px)');const mq=()=>{toggle.hidden=!media.matches;close()};media.addEventListener?.('change',mq);mq();quick.hidden=false;sync();
})();