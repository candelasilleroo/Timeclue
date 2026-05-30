let cart = [];

const cartPanel = document.getElementById("cartPanel");

document.getElementById("cartBtn")
.addEventListener("click", toggleCart);

function toggleCart(){
cartPanel.classList.toggle("open");
}

function addToCart(name, price){

const item = cart.find(
p => p.name === name
);

if(item){
item.quantity++;
}
else{
cart.push({
name:name,
price:price,
quantity:1
});
}

updateCart();
}

function updateCart(){

const container =
document.getElementById("cartItems");

container.innerHTML="";

let subtotal=0;
let count=0;

cart.forEach((item,index)=>{

subtotal += item.price * item.quantity;
count += item.quantity;

container.innerHTML += `
<div class="cart-item">
<h4>${item.name}</h4>
<p>${item.quantity} x ${item.price.toFixed(2)} €</p>
<button onclick="removeItem(${index})">
Eliminar
</button>
</div>
`;
});

document.getElementById("subtotal")
.innerText =
subtotal.toFixed(2) + " €";

document.getElementById("cartCount")
.innerText = count;
}

function removeItem(index){

cart.splice(index,1);

updateCart();
}

function showCheckout(){

if(cart.length===0){
alert("El carrito está vacío");
return;
}

document.getElementById("checkoutModal")
.style.display="flex";
}

document.getElementById("checkoutForm")
.addEventListener("submit",function(e){

e.preventDefault();

document.getElementById("checkoutModal")
.style.display="none";

alert(
"✅ Pedido registrado correctamente.\n\nEsta es una simulación académica. No se realizará ningún cobro."
);

cart=[];

updateCart();

});
