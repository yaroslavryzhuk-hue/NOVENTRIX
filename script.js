'use strict';
const q=(s)=>document.querySelector(s);
const qa=(s)=>Array.from(document.querySelectorAll(s));
const menu=q('.menu-toggle'), links=q('#nav-links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
qa('#nav-links a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.documentElement.classList.add('motion-ready');
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
 qa('.reveal').forEach(el=>observer.observe(el));
}
const charts={
 '1W':['1 week','M0 88 50 97 100 70 150 77 200 55 250 65 300 37 350 48 400 21 450 35 500 18'],
 '1M':['1 month','M0 103 50 78 100 91 150 43 200 65 250 35 300 58 350 20 400 38 450 9 500 18'],
 '3M':['3 months','M0 98 50 85 100 100 150 72 200 40 250 55 300 37 350 65 400 29 450 40 500 18'],
 '1Y':['1 year','M0 112 50 91 100 105 150 78 200 96 250 57 300 70 350 34 400 46 450 8 500 18']
};
qa('[data-period]').forEach(btn=>btn.addEventListener('click',()=>{
 const data=charts[btn.dataset.period];
 if(!data)return;
 qa('[data-period]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 q('#period-label').textContent='Illustrative performance · '+data[0];
 q('#demo-chart').setAttribute('d',data[1]);
}));
const toggle=q('#balance-toggle');
toggle.addEventListener('click',()=>{const hidden=toggle.getAttribute('aria-pressed')!=='true';toggle.setAttribute('aria-pressed',String(hidden));toggle.setAttribute('aria-label',hidden?'Show demo balance':'Hide demo balance');q('#demo-balance').textContent=hidden?'••••••••':'$24,850.00';});
const dialog=q('#demo-dialog');
const assets={BTC:['Bitcoin','Bitcoin','$12,425.00'],ETH:['Ethereum','Ethereum','$6,212.50'],USDT:['Tether','ERC-20 / TRC-20','$4,970.00'],TRX:['TRON','TRON','$1,242.50']};
let previousFocus;
function openDialog(title,kicker,paragraphs,fields=[]){
 previousFocus=document.activeElement;
 q('#dialog-title').textContent=title;q('#dialog-kicker').textContent=kicker;
 const body=q('#dialog-body');body.replaceChildren();
 paragraphs.forEach(value=>{const p=document.createElement('p');p.textContent=value;body.append(p);});
 fields.forEach(([label,value])=>{const div=document.createElement('div');div.className='dialog-field';const strong=document.createElement('strong');strong.textContent=value;div.append(document.createTextNode(label+': '),strong);body.append(div);});
 if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
}
function closeDialog(){if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');previousFocus?.focus();}}
qa('.dialog-close,.dialog-done').forEach(b=>b.addEventListener('click',closeDialog));
dialog.addEventListener('close',()=>previousFocus?.focus());
dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog();});
qa('[data-asset]').forEach(b=>b.addEventListener('click',()=>{const asset=assets[b.dataset.asset];if(!asset)return;openDialog(asset[0],'ILLUSTRATIVE ASSET',['This is a sample asset from the portfolio preview. It does not represent a live balance or confirmed availability.'],[['Network',asset[1]],['Illustrative value',asset[2]]]);}));
qa('[data-demo-action]').forEach(b=>b.addEventListener('click',()=>openDialog(b.dataset.demoAction+' digital assets','DEMO ONLY',[b.dataset.demoAction==='Receive'?'A live receive flow would require selecting a supported asset and network, then obtaining a wallet address.':'A live send flow would require selecting an asset and network, reviewing the recipient address, amount, fees and applicable checks.','This preview does not generate addresses, collect credentials, accept funds or execute transfers.'])));
qa('[data-notice]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.notice==='risk'){openDialog('Digital asset risk','IMPORTANT INFORMATION',['Digital assets can be volatile and transfers may be irreversible. Network compatibility, transaction fees, operational risks and applicable restrictions should be considered before using any live service.','This website is informational and does not provide investment advice, accept funds or execute transactions.']);}else{openDialog('Website privacy','INFORMATIONAL WEBSITE',['This website does not include account registration, tracking scripts, cookies set by the site code, or forms collecting personal information.','The hosting provider may process technical request information for delivery and security. A service-specific privacy policy must be provided before onboarding or collecting personal information.']);}}));
q('#year').textContent=String(new Date().getFullYear());
