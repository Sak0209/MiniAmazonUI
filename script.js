const products=[
{id:1,name:"Wireless Headphones",category:"Electronics",price:1499,icon:"🎧",rating:"★★★★☆"},
{id:2,name:"Smart Watch",category:"Electronics",price:2299,icon:"⌚",rating:"★★★★★"},
{id:3,name:"Everyday Backpack",category:"Fashion",price:999,icon:"🎒",rating:"★★★★☆"},
{id:4,name:"Classic Sneakers",category:"Fashion",price:1799,icon:"👟",rating:"★★★★☆"},
{id:5,name:"Desk Lamp",category:"Home",price:799,icon:"💡",rating:"★★★★☆"},
{id:6,name:"Coffee Mug Set",category:"Home",price:499,icon:"☕",rating:"★★★★★"},
{id:7,name:"Bluetooth Speaker",category:"Electronics",price:1299,icon:"🔊",rating:"★★★★☆"},
{id:8,name:"Travel Bottle",category:"Home",price:349,icon:"🧴",rating:"★★★★☆"}
];
let cart={};let searchTerm="";
const grid=document.getElementById("productGrid"),filter=document.getElementById("categoryFilter");
const money=n=>"₹"+n.toLocaleString("en-IN");
function renderProducts(){const category=filter.value;const shown=products.filter(p=>(category==="All"||p.category===category)&&p.name.toLowerCase().includes(searchTerm));document.getElementById("resultText").textContent=`Showing ${shown.length} product(s)`;grid.innerHTML=shown.length?shown.map(p=>`<article class="product-card"><div class="product-image">${p.icon}</div><p class="category">${p.category}</p><h3>${p.name}</h3><div class="rating">${p.rating}</div><div class="price-row"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">Add to cart</button></div></article>`).join(""):'<p class="empty">No products found. Try another search.</p>';}
function renderCart(){const entries=Object.entries(cart);document.getElementById("cartCount").textContent=entries.reduce((s,[,q])=>s+q,0);document.getElementById("cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `<div class="cart-line"><div><b>${p.name}</b><small>${money(p.price)} each</small></div><div class="qty"><button data-qty="${id}" data-change="-1">−</button>${q}<button data-qty="${id}" data-change="1">+</button></div></div>`}).join(""):'<p class="empty">Your cart is empty.</p>';document.getElementById("cartTotal").textContent=money(entries.reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0));}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800);}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=b.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();toast("Added to your cart");});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const id=b.dataset.qty;cart[id]+=Number(b.dataset.change);if(cart[id]<=0)delete cart[id];renderCart();});
document.getElementById("searchBtn").addEventListener("click",()=>{searchTerm=document.getElementById("searchInput").value.trim().toLowerCase();renderProducts();});
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("searchBtn").click();});
filter.addEventListener("change",renderProducts);
document.getElementById("cartToggle").addEventListener("click",()=>document.getElementById("cartPanel").classList.add("open"));
document.getElementById("closeCart").addEventListener("click",()=>document.getElementById("cartPanel").classList.remove("open"));
document.getElementById("checkoutBtn").addEventListener("click",()=>{if(!Object.keys(cart).length){toast("Your cart is empty");return;}cart={};renderCart();document.getElementById("cartPanel").classList.remove("open");toast("Demo order placed successfully!");});
renderProducts();renderCart();