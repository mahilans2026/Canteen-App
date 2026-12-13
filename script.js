const products = [
  {name:"French Fries",price:60,cat:"snacks"},{name:"Masala Fries",price:70,cat:"snacks"},{name:"Veg Nuggets",price:70,cat:"snacks"},{name:"Classic Veg Sandwich",price:60,cat:"snacks"},
  {name:"Veg Roll",price:70,cat:"rolls"},{name:"Schezwan Roll",price:80,cat:"rolls"},{name:"Veg Wrap",price:70,cat:"rolls"},{name:"Cheese Balls",price:80,cat:"rolls"},
  {name:"Gobi Manchurian",price:90,cat:"starters"},{name:"Chilli Paneer",price:100,cat:"starters"},{name:"Veg Lollipop",price:90,cat:"starters"},{name:"Baby Corn Manchurian",price:90,cat:"starters"},
  {name:"Iced Tea",price:40,cat:"drinks"},{name:"Cold Coffee",price:60,cat:"drinks"},{name:"Mojito",price:60,cat:"drinks"},{name:"Fruit Juice",price:50,cat:"drinks"}
];
let cart = [];
const screens = [...document.querySelectorAll(".screen")];
function show(id){screens.forEach(s=>s.classList.toggle("hidden",s.id!==id));}
function renderMenu(category="all"){
  document.getElementById("menu-list").innerHTML = products.filter(p=>category==="all"||p.cat===category).map((p)=>`<div class="food-row"><span>${p.name}</span><span>₹${p.price} <button data-add="${p.name}">Add +</button></span></div>`).join("");
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.category===category));
}
function updateCart(){
  const count=cart.reduce((n,x)=>n+x.qty,0), total=cart.reduce((n,x)=>n+x.price*x.qty,0);
  document.getElementById("cart-summary").textContent=`${count} items · ₹${total}`;
  document.getElementById("cart-total").textContent=`₹${total}`;
  document.getElementById("preorder-total").textContent=`Total: ₹${total}`;
  document.getElementById("cart-items").innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><span>${x.name} × ${x.qty}</span><span class="qty"><button data-minus="${x.name}">−</button> ${x.qty} <button data-plus="${x.name}">+</button>　₹${x.price*x.qty}</span></div>`).join(""):"<p>Your cart is empty. Go back and add some food.</p>";
}
document.addEventListener("click",e=>{
  const go=e.target.closest("[data-go]"); if(go){show(go.dataset.go);return;}
  const add=e.target.closest("[data-add]"); if(add){const p=products.find(x=>x.name===add.dataset.add);const found=cart.find(x=>x.name===p.name);found?found.qty++:cart.push({...p,qty:1});updateCart();add.textContent="Added ✓";return;}
  const plus=e.target.closest("[data-plus]"); if(plus){cart.find(x=>x.name===plus.dataset.plus).qty++;updateCart();return;}
  const minus=e.target.closest("[data-minus]"); if(minus){const x=cart.find(x=>x.name===minus.dataset.minus);x.qty--;if(x.qty<=0)cart=cart.filter(y=>y!==x);updateCart();}
});
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>renderMenu(t.dataset.category)));
document.getElementById("view-cart").addEventListener("click",()=>{updateCart();show("cart");});
document.getElementById("checkout").addEventListener("click",()=>{if(!cart.length){alert("Please add at least one food item.");return;}show("preorder");});
document.getElementById("place-order").addEventListener("click",()=>{if(!cart.length){show("menu");return;}show("qr");});
document.getElementById("token-number").textContent=String(Math.floor(10+Math.random()*89));
renderMenu();updateCart();show("welcome");
