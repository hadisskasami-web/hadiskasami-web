// ---------- PRICE DATABASE (edit values here) ----------
const PRICE_DB = {
  "Phones": {
    "iphone 11": { min: 120, max: 220 },
    "iphone 12": { min: 200, max: 320 },
    "samsung galaxy s20": { min: 150, max: 280 },
    "pixel 5": { min: 120, max: 220 }
  },
  "Consoles": {
    "ps5": { min: 350, max: 520 },
    "ps4": { min: 120, max: 220 },
    "nintendo switch": { min: 180, max: 300 },
    "xbox series x": { min: 380, max: 520 }
  },
  "Laptops": {
    "macbook air 2020": { min: 450, max: 700 },
    "macbook pro 2019": { min: 650, max: 1200 },
    "dell xps 13": { min: 300, max: 700 }
  },
  "Headphones": {
    "airpods pro": { min: 90, max: 150 },
    "sony wh1000xm4": { min: 150, max: 270 },
    "bose qc35": { min: 120, max: 220 }
  },
  "GPUs": {
    "rtx 3070": { min: 350, max: 650 },
    "gtx 1660": { min: 120, max: 240 },
    "rtx 3080": { min: 600, max: 1200 }
  },
  "Cameras": {
    "sony a7iii": { min: 900, max: 1500 },
    "canon r6": { min: 1200, max: 2100 }
  },
  "Smartwatches": {
    "apple watch series 6": { min: 140, max: 280 },
    "samsung galaxy watch 3": { min: 90, max: 220 }
  },
  "Shoes": {
    "nike air force 1": { min: 30, max: 90 },
    "yeezy boost 350": { min: 120, max: 350 }
  },
  "Fashion": {
    "gucci belt": { min: 250, max: 800 },
    "supreme tee": { min: 80, max: 300 }
  },
  "Bikes": {
    "specialized allez": { min: 250, max: 900 },
    "mountain bike": { min: 120, max: 600 }
  },
  "Appliances": {
    "macbook charger": { min: 20, max: 60 },
    "dyson v8": { min: 80, max: 200 }
  }
};

// ---------- UI Helpers ----------
function showPanel(id) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('visible'));
  const el = document.getElementById(id);
  if (el) el.classList.add('visible');
  document.querySelectorAll('.top-nav .nav-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.querySelector(`.top-nav .nav-btn[data-target="${id}"]`);
  if (activeBtn) activeBtn.classList.add('active');
}

document.querySelectorAll('.top-nav .nav-btn').forEach(btn => {
  btn.addEventListener('click', () => showPanel(btn.dataset.target));
});

// initial view
showPanel('home');

// category quick buttons
document.querySelectorAll('.cat-btn').forEach(b => {
  b.addEventListener('click', () => openCategory(b.dataset.cat));
});

function openCategory(catName) {
  showPanel('categories');
  renderCategories();
  // highlight items for selected category
  const itemsDiv = document.getElementById('itemsList');
  itemsDiv.innerHTML = '';
  const cat = PRICE_DB[catName];
  if (!cat) {
    itemsDiv.innerHTML = `<div class="card">No items in ${catName}</div>`;
    return;
  }
  Object.keys(cat).forEach(key => {
    const item = key;
    const {min, max} = cat[key];
    const row = document.createElement('div');
    row.className = 'item-row';
    row.innerHTML = `<div>${item}</div><div>$${min} – $${max} <button class="small" data-item="${item}">Use</button></div>`;
    itemsDiv.appendChild(row);
  });
  // attach Use buttons
  itemsDiv.querySelectorAll('button.small').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('searchInput').value = btn.dataset.item;
      showPanel('search');
      performSearch(btn.dataset.item);
    });
  });
}

function renderCategories() {
  const list = document.getElementById('categoryList');
  list.innerHTML = '';
  Object.keys(PRICE_DB).forEach(cat => {
    const c = document.createElement('div');
    c.className = 'category-card';
    c.innerText = cat;
    c.addEventListener('click', () => openCategory(cat));
    list.appendChild(c);
  });
}
renderCategories();

// ---------- SEARCH / LOOKUP ----------
document.getElementById('searchBtn').addEventListener('click', () => {
  const val = document.getElementById('searchInput').value.trim();
  performSearch(val);
});

function lookupItem(nameLower) {
  // exact match
  for (const cat in PRICE_DB) {
    if (PRICE_DB[cat][nameLower]) return { item: nameLower, price: PRICE_DB[cat][nameLower], category: cat };
  }
  // substring match - first found
  for (const cat in PRICE_DB) {
    for (const key in PRICE_DB[cat]) {
      if (key.includes(nameLower) || nameLower.includes(key)) {
        return { item: key, price: PRICE_DB[cat][key], category: cat };
      }
    }
  }
  return null;
}

function performSearch(raw) {
  const q = (raw || document.getElementById('searchInput').value || '').toLowerCase().trim();
  const title = document.getElementById('resultTitle');
  const priceEl = document.getElementById('resultPrice');
  const notes = document.getElementById('resultNotes');

  if (!q) {
    title.innerText = 'Type an item to search';
    priceEl.innerText = '';
    notes.innerText = '';
    return;
  }

  const found = lookupItem(q);
  if (!found) {
    title.innerText = `No data for "${q}"`;
    priceEl.innerText = 'Try another name or check categories';
    notes.innerText = '';
    return;
  }

  title.innerText = found.item;
  priceEl.innerText = `$${found.price.min} — $${found.price.max}`;
  notes.innerText = `Category: ${found.category}. These are estimated resale ranges.`;
}

// make Enter key also search
document.getElementById('searchInput').addEventListener('keypress', function(e){
  if (e.key === 'Enter') performSearch(this.value);
});