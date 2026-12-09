const titles = ['Yatakta Kahvaltı','Bugün Kraliçesin','Masaj Zamanı','Sinema Gecesi','Dile Benden Dileğini','Bugün Mutfak Benim','Haklısın Aşkım','Romantik Akşam Yemeği','Bugün Nazını Çekme Günü','Sınırsız Sarılma','Kahve Bahane','Bugün Senin Günün','Gece Sohbeti','Sana Bir Mektubum Var','Beş Güzel Sebep','Nostalji Gecesi','Tatlı Bir Kaçamak','Minik Bir Macera','Bütün Dikkatim Sende','Tekrar Kullanma Hakkı','Kuralları Sen Belirle!'];
const el = id => document.getElementById(id);
const art = id => './assets/' + String(id).padStart(2,'0') + '.png';
const key = 'sedat.mutluluk.v1';
const read = () => JSON.parse(localStorage.getItem(key) || '{}');
const date = value => new Date(value).toLocaleDateString('tr-TR');
let filter = 'all', selected, confirming = false;
function render() {
  const used = read();
  const total = Object.keys(used).length;
  el('count').textContent = (21-total) + ' kupon hazır · ' + total + ' kupon kullanıldı';
  el('cards').replaceChildren();
  titles.forEach((title,index) => {
    const id = index+1, entry = used[id];
    if ((filter==='used' && !entry) || (filter==='ready' && entry)) return;
    const button = document.createElement('button');
    button.className = 'card';
    const img = new Image(); img.src = art(id); img.alt = title; img.loading = 'lazy';
    const status = document.createElement('span');
    status.textContent = (id===21?'Joker':'Kupon '+id) + ' · ' + (entry?'Kullanıldı · '+date(entry.at):'Kullanıma hazır');
    button.append(img,status); button.onclick = () => openTicket(id);
    el('cards').append(button);
  });
  el('empty').hidden = !!el('cards').childElementCount;
}
function openTicket(id) {
  selected = id; confirming = false;
  const used = read(), entry = used[id];
  el('ticket').src = art(id); el('ticket').alt = titles[id-1];
  el('title').textContent = titles[id-1];
  el('error').textContent = ''; el('wish').value = '';
  el('wish').disabled = false; el('repeat').disabled = false;
  el('wishLabel').hidden = id!==21; el('repeatLabel').hidden = id!==20;
  el('wish').required = id===21;
  el('repeat').replaceChildren();
  for (const k of Object.keys(used).filter(k=>Number(k)!==20)) el('repeat').add(new Option(titles[Number(k)-1],k));
  const blocked = id===20 && !el('repeat').length;
  el('info').textContent = entry ? date(entry.at)+' tarihinde kullanıldı.' + (entry.wish?'\nDileğin: '+entry.wish:'') + (entry.target?'\nYeniden seçtiğin kupon: '+titles[entry.target-1]:'') : blocked?'Önce başka bir kupon kullan. Sonra burada onu yeniden seçebilirsin.':'';
  el('useForm').hidden = !!entry || blocked;
  el('redeem').textContent = 'Kuponu kullan';
  if (!el('detail').open) el('detail').showModal();
}
el('useForm').onsubmit = async event => {
  event.preventDefault();
  const id = selected, wish = el('wish').value.trim(), target = Number(el('repeat').value);
  if (id===21 && !wish) {el('wish').focus();return;}
  if (!confirming) {
    confirming = true;
    el('wish').disabled = true; el('repeat').disabled = true;
    el('info').textContent = 'Bu kuponu şimdi kullanmak istiyor musun?';
    el('redeem').textContent = 'Evet, kullan'; return;
  }
  const save = () => {
    const used = read();
    if (!used[id] && (id!==20 || used[target])) {
      used[id] = {at:new Date().toISOString(), ...(id===21?{wish}:{}), ...(id===20?{target}:{})};
      localStorage.setItem(key,JSON.stringify(used));
    }
  };
  try {
    if(navigator.locks) await navigator.locks.request(key,save); else save();
    openTicket(id); render();
  } catch {el('error').textContent = 'Kullanım kaydedilemedi. Tarayıcı depolama iznini kontrol edip tekrar dene.';}
};
el('openBook').onclick = () => {el('cover').hidden=true; el('book').hidden=false; render();};
document.querySelectorAll('[data-filter]').forEach(button => button.onclick = () => {
  filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  render();
});
window.addEventListener('storage',event=>{if(event.key===key) render();});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
