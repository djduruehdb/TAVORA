(() => {
 const products = window.TAVORA_PRODUCTS || [];
 const grid = document.getElementById("product-grid");
 const searchInput = document.getElementById("search-input");
 const sortSelect = document.getElementById("sort-select");
 const count = document.getElementById("result-count");
 document.getElementById("year").textContent = new Date().getFullYear();
 function render(){
  const term = searchInput.value.trim().toLowerCase();
  let list = products.filter(p => [p.name,p.category,p.description].join(" ").toLowerCase().includes(term));
  if(sortSelect.value === "az") list.sort((a,b)=>a.name.localeCompare(b.name));
  count.textContent = list.length + (list.length === 1 ? " product idea" : " product ideas");
  if(!list.length){grid.innerHTML='<div class="empty-state">No matches found. Try another search.</div>';return;}
  grid.innerHTML = list.map(p => `<article class="product-card">
   <div class="product-visual" aria-hidden="true">${p.icon}</div>
   <div class="product-info"><span class="product-category">${p.category}</span>
   <h3>${p.name}</h3><p>${p.description}</p>
   <div class="price-placeholder">Price: check retailer</div>
   <button class="product-action" type="button" data-product="${p.id}">Details coming soon</button></div>
  </article>`).join("");
 }
 document.getElementById("search-form").addEventListener("submit",e=>{e.preventDefault();render();document.getElementById("popular").scrollIntoView({behavior:"smooth"});});
 searchInput.addEventListener("input",render);
 sortSelect.addEventListener("change",render);
 render();
})();