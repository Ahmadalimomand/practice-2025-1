const services = [
  {id:"diagnostics",name:"Компьютерная диагностика",category:"Диагностика",icon:"⌕",desc:"Проверим основные системы автомобиля и подготовим понятный список рекомендаций."},
  {id:"maintenance",name:"Плановое ТО",category:"Обслуживание",icon:"⚙",desc:"Замена масла, фильтров и расходных материалов по регламенту."},
  {id:"engine",name:"Ремонт двигателя",category:"Ремонт",icon:"🔧",desc:"Диагностика неисправности и ремонт двигателя после согласования работ."},
  {id:"suspension",name:"Ремонт подвески",category:"Ремонт",icon:"🚘",desc:"Проверка ходовой части, поиск стуков и замена изношенных деталей."},
  {id:"brakes",name:"Тормозная система",category:"Ремонт",icon:"◉",desc:"Осмотр тормозов, замена колодок и дисков, проверка жидкости."},
  {id:"tires",name:"Шиномонтаж",category:"Обслуживание",icon:"◉",desc:"Сезонная замена колёс, балансировка и проверка давления."},
  {id:"body",name:"Кузовной ремонт",category:"Кузов",icon:"✦",desc:"Восстановление кузова и отдельных элементов после повреждений."},
  {id:"paint",name:"Покраска кузова",category:"Кузов",icon:"◐",desc:"Подбор оттенка и локальная или полная покраска деталей."},
  {id:"polish",name:"Полировка кузова",category:"Кузов",icon:"✧",desc:"Уход за лакокрасочным покрытием и удаление мелких царапин."},
  {id:"wash",name:"Автомойка",category:"Уход",icon:"✿",desc:"Комплексная мойка кузова и уборка салона."},
  {id:"tuning",name:"Тюнинг и оклейка",category:"Уход",icon:"✧",desc:"Оклейка плёнкой и аккуратные работы по индивидуальному запросу."},
  {id:"exhaust",name:"Ремонт выхлопной системы",category:"Ремонт",icon:"≋",desc:"Проверка герметичности и ремонт элементов выхлопной системы."}
];
const CART_KEY = "aaronAutoCart";
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch{return []}}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart));updateCartCount()}
function updateCartCount(){const count=getCart().length;document.querySelectorAll("[data-cart-count]").forEach(el=>el.textContent=count)}
function showToast(message){let toast=document.querySelector(".toast");if(!toast){toast=document.createElement("div");toast.className="toast";document.body.appendChild(toast)}toast.textContent=message;toast.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove("show"),2300)}
function renderServices(){
 const grid=document.getElementById("serviceGrid");if(!grid)return;
 const search=(document.getElementById("serviceSearch")?.value||"").trim().toLowerCase();
 const active=document.querySelector(".filter-chip.active")?.dataset.filter||"Все";
 const filtered=services.filter(s=>(active==="Все"||s.category===active)&&(s.name+" "+s.desc+" "+s.category).toLowerCase().includes(search));
 grid.innerHTML="";
 if(!filtered.length){grid.innerHTML='<div class="panel" style="grid-column:1/-1;text-align:center;padding:35px">По этому запросу услуг не найдено.</div>';return}
 filtered.forEach(s=>{const card=document.createElement("article");card.className="service-card";card.innerHTML='<div class="icon-box">'+s.icon+'</div><h3>'+s.name+'</h3><p>'+s.desc+'</p><div class="service-bottom"><span class="price-note">Стоимость — по запросу</span><button class="button small" data-add="'+s.id+'">＋ Добавить</button></div>';grid.appendChild(card)})
}
function renderCart(){
 const list=document.getElementById("cartItems");if(!list)return;
 const cart=getCart();const empty=document.getElementById("emptyCart");const layout=document.getElementById("cartLayout");
 if(!cart.length){empty.hidden=false;layout.hidden=true;return}
 empty.hidden=true;layout.hidden=false;
 const counts={};cart.forEach(id=>counts[id]=(counts[id]||0)+1);
 list.innerHTML="";
 Object.entries(counts).forEach(([id,qty])=>{const service=services.find(s=>s.id===id);if(!service)return;const row=document.createElement("div");row.className="cart-row";row.innerHTML='<div><h3>'+service.name+'</h3><span class="muted">'+service.category+'</span></div><div class="quantity"><button aria-label="Уменьшить" data-cart-action="minus" data-id="'+id+'">−</button><strong>'+qty+'</strong><button aria-label="Добавить ещё" data-cart-action="plus" data-id="'+id+'">＋</button></div><button class="remove-button" aria-label="Удалить" data-cart-action="remove" data-id="'+id+'">×</button>';list.appendChild(row)});
 document.getElementById("cartItemCount").textContent=cart.length;const asideCount=document.getElementById("cartItemCountAside");if(asideCount)asideCount.textContent=cart.length;
}
document.addEventListener("click",event=>{
 const add=event.target.closest("[data-add]");if(add){const cart=getCart();cart.push(add.dataset.add);saveCart(cart);showToast("Услуга добавлена в корзину");return}
 const filter=event.target.closest(".filter-chip");if(filter){document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x===filter));renderServices();return}
 const action=event.target.closest("[data-cart-action]");if(action){let cart=getCart();const id=action.dataset.id;if(action.dataset.cartAction==="plus")cart.push(id);if(action.dataset.cartAction==="minus"){const i=cart.indexOf(id);if(i>=0)cart.splice(i,1)}if(action.dataset.cartAction==="remove")cart=cart.filter(x=>x!==id);saveCart(cart);renderCart()}
});
document.addEventListener("input",event=>{if(event.target.id==="serviceSearch")renderServices()});
document.addEventListener("DOMContentLoaded",()=>{
 updateCartCount();renderServices();renderCart();
 const form=document.getElementById("requestForm");if(form){const select=document.getElementById("requestedService");services.forEach(s=>{const option=document.createElement("option");option.value=s.id;option.textContent=s.name;select.appendChild(option)});const cart=getCart();if(cart[0])select.value=cart[0];
 form.addEventListener("submit",event=>{event.preventDefault();const request={name:form.elements.name.value,phone:form.elements.phone.value,service:select.options[select.selectedIndex].text,comment:form.elements.comment.value,date:new Date().toISOString()};const requests=JSON.parse(localStorage.getItem("aaronAutoRequests")||"[]");requests.push(request);localStorage.setItem("aaronAutoRequests",JSON.stringify(requests));document.getElementById("requestSuccess").classList.add("show");form.reset();select.value="";})}
});

