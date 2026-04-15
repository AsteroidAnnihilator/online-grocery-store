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


// sample products
let products = JSON.parse(localStorage.getItem("products"));

if(!products){

products = [
{id:1,name:"Apple",price:50},
{id:2,name:"Milk",price:20},
{id:3,name:"Bread",price:30},
{id:4,name:"Rice",price:80},
{id:5,name:"Eggs",price:60}
];

localStorage.setItem("products",JSON.stringify(products));
}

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

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push(id);

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to cart");

}

function loadCart(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let products = JSON.parse(localStorage.getItem("products")) || [];

if(cart.length == 0){
document.getElementById("cartItems").innerHTML =
"Your cart is empty <br><a href='home.html'>View Products</a>";
return;
}

let total = 0;
let html = "";

cart.forEach(id => {

let p = products.find(x => x.id == id);

total += p.price;

html += `
<div class="cart-item">
<div>
<h4>${p.name}</h4>
<p>₹${p.price}</p>
</div>

<button onclick="removeItem(${id})">Delete</button>

</div>
`;

});

document.getElementById("cartItems").innerHTML = html;
document.getElementById("total").innerText = "Total: ₹" + total;

localStorage.setItem("cartTotal", total);

}

function removeItem(id){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart = cart.filter(x => x != id);

localStorage.setItem("cart", JSON.stringify(cart));

loadCart();

}

function checkout(){
window.location.href = "transaction.html";
}

function loadTransaction(){

let total = localStorage.getItem("cartTotal") || 0;

let discount = total * 0.1;
let gst = total * 0.05;

let final = total - discount + gst;

document.getElementById("price").innerText =
"Total Product Price: ₹" + total;

document.getElementById("discount").innerText =
"Discount: ₹" + discount;

document.getElementById("gst").innerText =
"GST: ₹" + gst;

document.getElementById("final").innerText =
"Order Total: ₹" + final;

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

let invoice = `
<h2 style="color:green">Order Placed Successfully</h2>

<h3>Invoice</h3>

<p>Transaction ID: ${transactionId}</p>
<p>Customer ID: ${user.id}</p>
<p>Product IDs: ${cart.join(", ")}</p>
<p>Total Amount: ₹${total}</p>
<p>No of items: ${cart.length}</p>
<p>Payment: ${payment.value}</p>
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

function loadProfile(){

let user = JSON.parse(localStorage.getItem("currentUser"));

document.getElementById("profileName").innerText =
"Welcome " + user.name;

document.getElementById("pname").value = user.name;
document.getElementById("pemail").value = user.email;
document.getElementById("ppassword").value = user.password;
document.getElementById("paddress").value = user.address;
document.getElementById("pcontact").value = user.contact;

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