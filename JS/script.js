function login() {

    let id = document.getElementById("loginId").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let found = users.find(user => 
        user.id == id && user.password == password
    );

    if(found){
        localStorage.setItem("currentUser", JSON.stringify(found));
        window.location.href = "home.html";
    }
    else{
        document.getElementById("loginError").innerText =
        "ID/password not valid";
    }
}

function register(){

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();
let address = document.getElementById("address").value.trim();
let contact = document.getElementById("contact").value.trim();


// validations

if(!/^[A-Za-z ]+$/.test(name)){
alert("Customer Name must have alphabets only");
return;
}

if(!email.includes("@")){
alert("Email id not valid");
return;
}

let passRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%^&+=]).{5,}$/;

if(!passRegex.test(password)){
alert("Password is not matching the criteria");
return;
}

if(address == ""){
alert("Address cannot be blank");
return;
}

if(!/^[0-9]{10}$/.test(contact)){
alert("Contact number not valid");
return;
}


// generate random ID
let id = Math.floor(10000 + Math.random() * 90000);

// save to localStorage

let users = JSON.parse(localStorage.getItem("users")) || [];

users.push({
id,
name,
email,
password,
address,
contact
});

localStorage.setItem("users", JSON.stringify(users));

document.getElementById("regMsg").innerHTML =
"<span style='color:green'>Customer Registration successful.<br>Customer ID: "
+ id + "<br>Name: "+name+"<br>Email: "+email+"</span>";

}

function loadHome(){

let user = JSON.parse(localStorage.getItem("currentUser"));

if(!user){
window.location.href="login.html";
return;
}

document.getElementById("welcome").innerText =
"Hello " + user.name + " to Online Grocery Store";

let products = JSON.parse(localStorage.getItem("products")) || [];

displayProducts(products);

}


function displayProducts(products){

let html="";

products.forEach(p=>{

html+=`
<div class="product-card">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick="addToCart(${p.id})">Add to Cart</button>
</div>
`;

});

document.getElementById("products").innerHTML=html;

}

function addToCart(id){

let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let product = products.find(p => p.id == id);

let existing = cart.find(p => p.id == id);

if(existing){
existing.qty += 1;
}else{
product.qty = 1;
cart.push(product);
}

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to cart");

}

function loadCart(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

if(cart.length == 0){
document.getElementById("cartItems").innerHTML =
"Your cart is empty <br><a href='home.html'>View Products</a>";
return;
}

let subtotal = 0;
let html = "";

cart.forEach((p,index) => {

let itemTotal = p.price * p.qty;

subtotal += itemTotal;

html += `
<div class="cart-item">

<div>
<h4>${p.name}</h4>
<p>₹${p.price} x ${p.qty} = ₹${itemTotal}</p>
</div>

<div class="qty-controls">
<button onclick="decreaseQty(${index})">-</button>
<span>${p.qty}</span>
<button onclick="increaseQty(${index})">+</button>
</div>

<button onclick="removeItem(${index})">Delete</button>

</div>
`;

});

let gst = subtotal * 0.05;
let total = subtotal + gst;

document.getElementById("cartItems").innerHTML = html;

document.getElementById("total").innerHTML = `
Subtotal : $${subtotal} <br>
GST (5%) : $${gst.toFixed(2)} <br>
<b>Total : $${total.toFixed(2)}</b>
`;

localStorage.setItem("cartTotal", total);

}
function increaseQty(index){

let cart = JSON.parse(localStorage.getItem("cart"));

cart[index].qty += 1;

localStorage.setItem("cart", JSON.stringify(cart));

loadCart();

}

function decreaseQty(index){

let cart = JSON.parse(localStorage.getItem("cart"));

if(cart[index].qty > 1){
cart[index].qty -= 1;
}else{
cart.splice(index,1);
}

localStorage.setItem("cart", JSON.stringify(cart));

loadCart();

}

function removeItem(index){

let cart = JSON.parse(localStorage.getItem("cart"));

cart.splice(index,1);

localStorage.setItem("cart", JSON.stringify(cart));

loadCart();

}

function checkout(){
window.location.href = "transaction.html";
}

function enableEdit(){

document.getElementById("pname").disabled=false;
document.getElementById("pemail").disabled=false;
document.getElementById("ppassword").disabled=false;
document.getElementById("paddress").disabled=false;
document.getElementById("pcontact").disabled=false;

}

function saveProfile(){

let name = document.getElementById("pname").value;
let email = document.getElementById("pemail").value;
let password = document.getElementById("ppassword").value;
let address = document.getElementById("paddress").value;
let contact = document.getElementById("pcontact").value;

if(!/^[A-Za-z ]+$/.test(name)){
alert("Invalid name");
return;
}

if(!email.includes("@")){
alert("Invalid email");
return;
}

if(!/^[0-9]{10}$/.test(contact)){
alert("Invalid contact");
return;
}

let user = JSON.parse(localStorage.getItem("currentUser"));
let users = JSON.parse(localStorage.getItem("users"));

user.name = name;
user.email = email;
user.password = password;
user.address = address;
user.contact = contact;

localStorage.setItem("currentUser", JSON.stringify(user));

users = users.map(u => u.id == user.id ? user : u);

localStorage.setItem("users", JSON.stringify(users));

alert("Profile updated successfully");

}

function loadTransaction(){

let total = Number(localStorage.getItem("cartTotal")) || 0;

let discount = total * 0.1;
let gst = total * 0.05;
let delivery = 40;

let final = total - discount + gst + delivery;

document.getElementById("price").innerText =
"Total Product Price: ₹" + total;

document.getElementById("discount").innerText =
"Discount: - ₹" + discount;

document.getElementById("gst").innerText =
"GST (5%): ₹" + gst;

document.getElementById("delivery").innerText =
"Delivery Charges: ₹" + delivery;

document.getElementById("final").innerHTML =
"<b>Order Total: ₹" + final + "</b>";

localStorage.setItem("finalTotal", final);

}

function placeOrder(){

let payment = document.querySelector('input[name="pay"]:checked');

if(!payment){
alert("Select payment method");
return;
}

let user = JSON.parse(localStorage.getItem("currentUser"));
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = localStorage.getItem("finalTotal");

let transactionId = Math.floor(Math.random()*100000);
let date = new Date().toLocaleString();

let rows="";

cart.forEach(p=>{

rows += `
<tr>
<td>${p.id}</td>
<td>${p.name}</td>
<td>₹${p.price}</td>
<td>${p.qty}</td>
</tr>
`;

});

let invoice = `
<h2 class="success">Order Placed Successfully</h2>

<h3>Invoice</h3>

<p><b>Transaction ID:</b> ${transactionId}</p>
<p><b>Customer ID:</b> ${user.id}</p>
<p><b>Date:</b> ${date}</p>
<p><b>Payment:</b> ${payment.value}</p>

<table border="1" width="100%">
<tr>
<th>Product ID</th>
<th>Name</th>
<th>Price</th>
<th>Qty</th>
</tr>

${rows}

</table>

<h3>Total Amount: ₹${total}</h3>
<p>No of items: ${cart.length}</p>
`;

document.getElementById("invoice").innerHTML = invoice;


// save transaction
let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

transactions.push({
transactionId,
customerId:user.id,
products:cart,
total
});

localStorage.setItem("transactions",
JSON.stringify(transactions));

localStorage.removeItem("cart");

}

function togglePassword(){

let pass = document.getElementById("ppassword");

if(pass.type==="password"){
pass.type="text";
}
else{
pass.type="password";
}

}
function loadProfile(){

let user = JSON.parse(localStorage.getItem("currentUser"));

if(!user){
window.location.href="login.html";
return;
}

document.getElementById("profileName").innerText =
"Welcome " + user.name;

document.getElementById("pname").value = user.name || "";
document.getElementById("pemail").value = user.email || "";
document.getElementById("ppassword").value = user.password || "";
document.getElementById("paddress").value = user.address || "";
document.getElementById("pcontact").value = user.contact || "";

}

function deleteProfile(){

if(!confirm("Deactivate profile?")) return;

let user = JSON.parse(localStorage.getItem("currentUser"));
let users = JSON.parse(localStorage.getItem("users"));

user.status = "inactive";

users = users.map(u => u.id == user.id ? user : u);

localStorage.setItem("users", JSON.stringify(users));

localStorage.removeItem("currentUser");

alert("Your Profile is Inactivated Successfully");

window.location.href="login.html";

}

function logout(){
localStorage.removeItem("currentUser");
window.location.href="login.html";
}

function loadAdmin(){

document.getElementById("adminOutput").innerHTML =
"<p>Select an option above</p>";

}

function viewUsers(){

let users = JSON.parse(localStorage.getItem("users")) || [];

let html = `
<table class="admin-table">
<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Status</th>
</tr>
`;

users.forEach(u=>{
html+=`
<tr>
<td>${u.id}</td>
<td>${u.name}</td>
<td>${u.email}</td>
<td>${u.status || "Active"}</td>
</tr>
`;
});

html+="</table>";

document.getElementById("adminOutput").innerHTML=html;

}

function viewTransactions(){

let t = JSON.parse(localStorage.getItem("transactions")) || [];

let html = `
<table class="admin-table">
<tr>
<th>Transaction ID</th>
<th>Customer ID</th>
<th>Products</th>
<th>Total</th>
</tr>
`;

t.forEach(x=>{
html+=`
<tr>
<td>${x.transactionId}</td>
<td>${x.customerId}</td>
<td>${x.products.join(",")}</td>
<td>₹${x.total}</td>
</tr>
`;
});

html+="</table>";

document.getElementById("adminOutput").innerHTML=html;

}

function searchDomain(){

let domain = document.getElementById("domain").value;

let users = JSON.parse(localStorage.getItem("users")) || [];

let html="";

users.forEach(u=>{

if(u.email.includes(domain)){
html += `
<p>${u.id} ${u.name} ${u.email}</p>
`;
}

});

document.getElementById("adminOutput").innerHTML=html;

}

function highestProduct(){

let products = JSON.parse(localStorage.getItem("products")) || [];

let max = products[0];

products.forEach(p=>{
if(p.price > max.price)
max = p;
});

document.getElementById("adminOutput").innerHTML =
`<h3>Highest Price Product</h3>
<p>${max.name} - ₹${max.price}</p>`;

}

function sortProducts(){

let products = JSON.parse(localStorage.getItem("products")) || [];

products.sort((a,b)=> b.quantity - a.quantity);

let html = `
<table class="admin-table">
<tr>
<th>Name</th>
<th>Quantity</th>
<th>Price</th>
</tr>
`;

products.forEach(p=>{
html+=`
<tr>
<td>${p.name}</td>
<td>${p.quantity || 1}</td>
<td>₹${p.price}</td>
</tr>
`;
});

html+="</table>";

document.getElementById("adminOutput").innerHTML=html;

}

function addProductAdmin(){

let name = document.getElementById("pname").value;
let price = document.getElementById("pprice").value;
let qty = document.getElementById("pqty").value;

let products = JSON.parse(localStorage.getItem("products")) || [];

let id = Math.floor(Math.random()*1000);

products.push({
id,
name,
price:Number(price),
quantity:Number(qty)
});

localStorage.setItem("products", JSON.stringify(products));

alert("Product added successfully");

}
function updateProductAdmin(){

let id = document.getElementById("pid").value;
let name = document.getElementById("pname").value;
let price = document.getElementById("pprice").value;
let qty = document.getElementById("pqty").value;

let products = JSON.parse(localStorage.getItem("products")) || [];

products = products.map(p => {

if(p.id == id){
return {
id:p.id,
name:name,
price:Number(price),
quantity:Number(qty)
};
}

return p;

});

localStorage.setItem("products", JSON.stringify(products));

alert("Product updated");

}

function deleteProductAdmin(){

let id = document.getElementById("pid").value;

let products = JSON.parse(localStorage.getItem("products")) || [];

products = products.filter(p => p.id != id);

localStorage.setItem("products", JSON.stringify(products));

alert("Product deleted");

}

function viewProductsAdmin(){

let products = JSON.parse(localStorage.getItem("products")) || [];

let html = `
<table class="admin-table">
<tr>
<th>ID</th>
<th>Name</th>
<th>Price</th>
<th>Quantity</th>
</tr>
`;

products.forEach(p=>{
html+=`
<tr>
<td>${p.id}</td>
<td>${p.name}</td>
<td>₹${p.price}</td>
<td>${p.quantity || 1}</td>
</tr>
`;
});

html+="</table>";

document.getElementById("adminOutput").innerHTML=html;

}

function showAdminLogin(){
document.getElementById("adminPopup").style.display="flex";
}

function closeAdmin(){
document.getElementById("adminPopup").style.display="none";
}

function adminLogin(){

let id = document.getElementById("adminId").value;
let pass = document.getElementById("adminPass").value;

if(id==="admin" && pass==="admin123"){

localStorage.setItem("adminLogged",true);

window.location.href="admin.html";

}else{
alert("Invalid admin credentials");
}

}

function checkAdmin(){

let admin = localStorage.getItem("adminLogged");

if(!admin){
window.location.href="login.html";
}

}

function loadProducts(){

let products = JSON.parse(localStorage.getItem("products")) || [];

let html="";

products.forEach(p=>{

html += `
<div class="product-card">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick="addToCart(${p.id})">Add to Cart</button>
</div>
`;

});

document.getElementById("productList").innerHTML = html;

}

function loadOrders(){

let orders =
JSON.parse(localStorage.getItem("transactions")) || [];

if(orders.length==0){
document.getElementById("orders").innerHTML =
"No orders yet";
return;
}

let html="";

orders.forEach(o=>{

html+=`
<div class="order-card">

<h3>Transaction ID: ${o.transactionId}</h3>

<p>Customer: ${o.customerName}</p>

<p>Date: ${o.date}</p>

<p>Payment: ${o.payment}</p>

<p>Total: ₹${o.total}</p>

<hr>

</div>
`;

});

document.getElementById("orders").innerHTML = html;

}