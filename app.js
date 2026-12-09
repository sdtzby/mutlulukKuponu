const titles = ['Yatakta Kahvaltı','Bugün Kraliçesin','Masaj Zamanı','Sinema Gecesi','Dile Benden Dileğini','Bugün Mutfak Benim','Haklısın Aşkım','Romantik Akşam Yemeği','Bugün Nazını Çekme Günü','Sınırsız Sarılma','Kahve Bahane','Bugün Senin Günün','Gece Sohbeti','Sana Bir Mektubum Var','Beş Güzel Sebep','Nostalji Gecesi','Tatlı Bir Kaçamak','Minik Bir Macera','Bütün Dikkatim Sende','Tekrar Kullanma Hakkı','Kuralları Sen Belirle!'];
const notes = [
  "Sabah sen biraz daha uyu. Çayı ben koyarım.",
  "Bugün tek işin, canının ne istediğine karar vermek.",
  "Başını omzuma bırak, biraz soluklanalım.",
  "Filmi sen seç boncuğum. En güzel koltuk senin yanın.",
  "İçinden geçen o küçük dileği kulağıma söyle.",
  "Bu akşam mutfaktan sesler gelirse bil ki senin için.",
  "Peki boncuk gözlüm, bu sefer son söz senin.",
  "Masada iki tabak, karşımda sen. En sevdiğim akşam.",
  "Biraz nazlan bakalım, yüzünü güldürmenin yolunu bulurum.",
  "Kollarımın arasında sana hep yer var.",
  "Kahveyi nasıl sevdiğini biliyorum. Sen de yanıma gel yeter.",
  "Bugün takvimi kapatalım. Günü senin istediğin gibi yazalım.",
  "Uykumuz gelene kadar, aklına ne düşerse anlat.",
  "Bazı sözler el yazımla sana daha çok yakışıyor.",
  "Beşini bugün söylerim. Kalanlarını bir ömür anlatırım.",
  "Eski bir fotoğraf seç. O günkü bizi merak ettim.",
  "Canının çektiği şeyi söyle. Birlikte ilk lokmayı paylaşalım.",
  "Yolunu bilmediğimiz bir sokağı birlikte bulalım.",
  "Telefonu bir kenara bıraktım. Anlat boncuğum, dinliyorum.",
  "Bir daha yaşayalım dediğin anı seç. Ben de oradayım.",
  "Bu biletin satırlarını sana bıraktım, boncuk gözlüm."
];
const el = id => document.getElementById(id);
const art = id => './assets/' + String(id).padStart(2,'0') + '.png';
const key = 'sedat.mutluluk.v1';
const readState = () => JSON.parse(localStorage.getItem(key) || '{}');
function read() {
  const {spentCodes, ...coupons} = readState();
  return coupons;
}
const jokerHash = '7ddfbbb4f84a70226b57e79e518d79672ed1319e0c1068c918f29e1fe72e5a16';
const codeHashes = new Set(["aba5ca8f90c6233a910c40653a1992c6ea3a4d5ecd85bde77aa6b39db78ae775", "10d79218e0a40b65edf9ef2f1d22b03b6da70e4d75adb510c5a8683dde1e4039", "77a356f5d925a03e4e0d7bfa9c3f7a2fcbdd7529a1e4928497da5bc1dad97add", "0cf334f558b36f7f79fe63f1e86fd9f105c9973012f99e2a8342410901a7faea", "5076c44933340e9b908a5d6670bb40e5c72a0f281013862241a0ee2d4724f213", "4852be35ef04e30fca2e20bc7e4df89237e7cac81c4c5c7ae1c065016f6373c7", "4a340253423a20c44988c20dab28fdc3f192de679a64b08b0870e226c96ca392", "3c63a59edd3117bc493d6b316ffce0945b3626e1561a5574193f13f4a7f842bc", "2960d15ba29e65f04829778533a1ba6f3b87de29a1d51c4019638e3aea6f39d7", "1afc9f82896f8668433049a0df190acca87ddfc781cc407bcbb693e8850f0449", "fb54b72b73276fbe25d47cecfb583c0d9741c310ff0f889945046c1f97cb4e16", "c4052193e5a17f4b80a6489dc72717f80850c827ecb734635e18ce5b75a6da57", "c1f51b9e46125530fec722d6b91029a2426872cd58eed7c522d79ac482e0ee32", "bbedf71dcf84ce5097661237c3ce6f5a42f006406d3725df6e4c40879181d5ca", "3b9bc5a51b20189639601b8179ae88345a8445448f0e1573f796cb79503e9314", "5d06770e5e1e6738f1bc857bd16bcf76e076cb8d84064e8b786c4a05ea7adab0", "c0489ca4cfe525809171a5259dcb581fbc80c88ee7de9cefbecb6f1efce7e1e8", "e5c40b9b356551cf94afc0c3841f48432420b6a6a4672d5af051a31040795778", "c2c5d14e8b309f70c70664bbda213dcf26aa0bc33775e3f4134db412237e00a7", "bb834304643741e63f19a64a134fff429bfbb8e3a7fe586fea5914886a4daa23", "2bcd01b2e8eb7fa7867010d6acfbf2cc882e329f802acb9b15cfcd270378f9d7"]);
async function withLock(action) {
  if (navigator.locks) return navigator.locks.request(key, action);
  return action();
}

const date = value => new Date(value).toLocaleDateString('tr-TR');
let filter = 'all', selected, confirming = false;
function render() {
  const used = read();
  const total = Object.keys(used).length;
  el('count').textContent = (21-total) + ' kupon hazır · ' + total + ' kupon kullanıldı';
  el('surprise').disabled = total === titles.length;
  el('cards').replaceChildren();
  titles.forEach((title,index) => {
    const id = index+1, entry = used[id];
    if ((filter==='used' && !entry) || (filter==='ready' && entry)) return;
    const button = document.createElement('button');
    button.className = entry ? 'card usedCard' : 'card';
    const img = new Image(); img.src = art(id); img.alt = title; img.loading = 'lazy';
    const status = document.createElement('span');
    status.textContent = (id===21?'Joker':'Kupon '+id) + ' · ' + (entry?'Kullanıldı · '+date(entry.at):'Kullanıma hazır');
    const mount = document.createElement('div');
    mount.className = 'cardMount';
    mount.append(img);
    button.append(mount,status); button.onclick = () => openTicket(id);
    el('cards').append(button);
  });
  el('empty').hidden = !!el('cards').childElementCount;
}
function openTicket(id) {
  selected = id; confirming = false;
  const used = read(), entry = used[id];
  el('ticket').src = art(id); el('ticket').alt = titles[id-1];
  el('title').textContent = titles[id-1];
  el('note').textContent = notes[id-1];
  el('folio').textContent = id === 21 ? 'Joker · 21 / 21' : 'Bilet ' + String(id).padStart(2,'0') + ' / 21';
  const siblings = albumIds();
  const position = siblings.indexOf(id);
  el('prev').disabled = position < 1;
  el('next').disabled = position < 0 || position === siblings.length - 1;
  el('detail').scrollTop = 0;
  el('error').textContent = ''; el('wish').value = '';
  el('undoPanel').hidden = !entry;
  el('undoPanel').open = false;
  el('undoCode').value = '';
  el('wish').disabled = false; el('repeat').disabled = false;
  el('wishLabel').hidden = id!==21; el('repeatLabel').hidden = id!==20;
  el('wish').required = id===21;
  el('repeat').replaceChildren();
  for (const k of Object.keys(used).filter(k=>Number(k)!==20)) el('repeat').add(new Option(titles[Number(k)-1],k));
  const blocked = id===20 && !el('repeat').length;
  el('info').textContent = entry ? date(entry.at)+' tarihinde kullanıldı.' + (entry.wish?'\nDileğin: '+entry.wish:'') + (entry.target?'\nYeniden seçtiğin kupon: '+titles[entry.target-1]:'') : blocked?'Önce başka bir kupon kullan. Sonra burada onu yeniden seçebilirsin.':'';
  el('useForm').hidden = !!entry || blocked;
  el('redeem').textContent = 'Bu bileti kullan';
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
    const used = readState();
    if (!used[id] && (id!==20 || used[target])) {
      used[id] = {at:new Date().toISOString(), ...(id===21?{wish}:{}), ...(id===20?{target}:{})};
      localStorage.setItem(key,JSON.stringify(used));
    }
  };
  try {
    await withLock(save);
    openTicket(id); render();
  } catch {el('error').textContent = 'Kullanım kaydedilemedi. Tarayıcı depolama iznini kontrol edip tekrar dene.';}
};
el('undoForm').onsubmit = async event => {
  event.preventDefault();
  const id = selected;
  const code = el('undoCode').value.replace(/[\s-]/g, '');
  el('error').textContent = '';
  try {
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
    const hash = Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
    const message = await withLock(() => {
      const state = readState();
      if (hash !== jokerHash && !codeHashes.has(hash)) return 'Kod doğru görünmüyor. Rakamları kontrol et.';
      if (state.spentCodes?.includes(hash)) return 'Bu kod daha önce kullanıldı.';
      if (!state[id]) return 'Bu kupon zaten kullanıma hazır.';
      delete state[id];
      if (hash !== jokerHash) state.spentCodes = [...(state.spentCodes || []), hash];
      localStorage.setItem(key, JSON.stringify(state));
      return '';
    });
    if (message) { el('error').textContent = message; return; }
    openTicket(id);
    el('info').textContent = 'Kullanım geri alındı. Kuponun yeniden hazır.';
    render();
  } catch {
    el('error').textContent = 'İşlem kaydedilemedi. Lütfen tekrar dene.';
  }
};
function albumIds() {
  const used = read();
  return titles.map((_, i) => i + 1).filter(id =>
    filter === 'all' || (filter === 'used' ? !!used[id] : !used[id]));
}
function turnPage(step) {
  const ids = albumIds();
  const target = ids[ids.indexOf(selected) + step];
  if (target) openTicket(target);
}
el('prev').onclick = () => turnPage(-1);
el('next').onclick = () => turnPage(1);
el('surprise').onclick = () => {
  const used = read();
  const ready = titles.map((_, i) => i + 1).filter(id => !used[id] && (id !== 20 || Object.keys(used).length > 0));
  if (!ready.length) return;
  if (filter === 'used') document.querySelector('[data-filter="ready"]').click();
  openTicket(ready[Math.floor(Math.random() * ready.length)]);
};
el('openBook').onclick = () => {
  el('cover').hidden = true; el('book').hidden = false; render();
  window.scrollTo(0, 0); el('toCover').focus({preventScroll:true});
};
el('toCover').onclick = () => {
  el('book').hidden = true; el('cover').hidden = false;
  window.scrollTo(0, 0); el('openBook').focus({preventScroll:true});
};
document.querySelectorAll('[data-filter]').forEach(button => button.onclick = () => {
  filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  render();
});
window.addEventListener('storage',event=>{if(event.key===key) render();});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
