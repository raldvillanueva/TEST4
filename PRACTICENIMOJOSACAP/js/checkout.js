function loadCheckout(){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("summary-items");

  if(!container) return;

  container.innerHTML = "";

  let subtotal = 0;

  cart.forEach(item=>{
    item.qty = item.qty || 1;

    let itemTotal = item.price * item.qty;
    subtotal += itemTotal;

    container.innerHTML += `
      <div class="order-item">
        <img src="${item.img}" class="order-img">

        <div class="order-info">
          <p class="name">${item.name}</p>
          <p class="qty">x${item.qty}</p>
        </div>

        <div class="order-price">₱${itemTotal}</div>
      </div>
    `;
  });

  let total = subtotal + 50;

  document.getElementById("subtotal").innerText = subtotal;
  document.getElementById("total").innerText = total;
}

function placeOrder(){
  let name = document.getElementById("name").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let address = document.getElementById("address").value.trim();
  let city = document.getElementById("city").value.trim();

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if(cart.length === 0){
    showMsg("Your cart is empty");
    return;
  }

  // cookies (not boxes) require minimum 4 total pcs combined
  const totalCookieQty = cart
    .filter(i => i.name && i.name.toLowerCase().includes("cookie") && !i.name.toLowerCase().includes("box"))
    .reduce((sum, i) => sum + (i.qty || 1), 0);

  if(totalCookieQty > 0 && totalCookieQty < 4){
    showMsg("Cookies require a minimum of 4 pcs total to checkout");
    return;
  }

  if(name.length < 3){
    showMsg("Name must be at least 3 characters");
    return;
  }

    // 🔥 STRICT NUMBER CHECK FIRST
    if(!/^[0-9]+$/.test(phone)){
      showMsg("Phone number must contain numbers only");
      return;
    }

    // 🔥 FORMAT CHECK (PH NUMBER)
    if(!/^09\d{9}$/.test(phone)){
      showMsg("Invalid phone number");
      return;
    }

  if(address.length < 5){
    showMsg("Address is too short");
    return;
  }

  if(city.length < 2){
    showMsg("Enter valid city");
    return;
  }

  // 🔥 CALCULATE TOTAL
  let subtotal = 0;
  cart.forEach(item=>{
    subtotal += item.price * (item.qty || 1);
  });

  let total = subtotal + 50;

  // 🔥 SAVE ORDER — tied to the logged-in user's email
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const orderKey = currentUser ? "orders_" + currentUser.email : "orders_guest";

  let orders = JSON.parse(localStorage.getItem(orderKey)) || [];

  const orderId = 'WEB-' + Date.now();

  orders.push({
    id: orderId,
    items: cart,
    total: total,
    date: new Date().toISOString()
  });

  localStorage.setItem(orderKey, JSON.stringify(orders));

  // 🔔 PUSH TO ADMIN — so it appears in the admin Orders module
  const selectedPayment = document.querySelector('input[name="payment"]:checked')?.value || 'Cash on Delivery';

  const adminOrder = {
    id: orderId,
    customer: name,
    customerEmail: currentUser ? currentUser.email : 'guest',
    phone: phone,
    address: address + ', ' + city,
    items: cart.map(item => ({ id: item.name, name: item.name, qty: item.qty || 1, price: item.price, img: item.img || '' })),
    total: total,
    type: 'Online',
    status: 'Pending',
    date: new Date().toISOString(),
    payment: selectedPayment
  };
  const storeOrders = JSON.parse(localStorage.getItem('sl_store_orders')) || [];
  storeOrders.push(adminOrder);
  localStorage.setItem('sl_store_orders', JSON.stringify(storeOrders));

  // CLEAR CART
  localStorage.removeItem("cart");

  showMsg("Order placed successfully 🎉", "success");

  setTimeout(()=>{
    window.location.href = "../pages/orders.html";
  }, 1500);
}

// GO BACK 
function goBack(){
  window.location.href = "../pages/cart.html";
}


function showMsg(text, type="error"){
  const msg = document.getElementById("msg");

  msg.innerText = text;
  msg.className = "msg show " + type;

  setTimeout(()=>{
    msg.classList.remove("show");
  }, 2500);
}

function prefillFromProfile(){
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if(!user) return;

  const fullName = ((user.fname || "") + " " + (user.lname || "")).trim();
  if(fullName) document.getElementById("name").value = fullName;
  if(user.phone) document.getElementById("phone").value = user.phone;

  const addresses = user.addresses || [];
  if(addresses.length > 0){
    document.getElementById("address").value = addresses[0].address || "";
    document.getElementById("city").value = addresses[0].city || "";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadCheckout();
  prefillFromProfile();

  const phoneInput = document.getElementById("phone");

  if(!phoneInput) return; // safety

  // 🔥 BLOCK NON-NUMBER KEYS + SHOW MESSAGE
  phoneInput.addEventListener("keypress", function(e){
    if(!/[0-9]/.test(e.key)){
      e.preventDefault();
      showMsg("Numbers only ❌");
    }
  });

  // 🔥 CLEAN INPUT (extra safety)
  phoneInput.addEventListener("input", function(){
    const clean = this.value.replace(/[^0-9]/g, "");

    if(this.value !== clean){
      showMsg("Numbers only ❌");
    }

    this.value = clean;
  });

  // 🔥 BLOCK INVALID PASTE
  phoneInput.addEventListener("paste", function(e){
    const paste = (e.clipboardData || window.clipboardData).getData("text");

    if(!/^[0-9]+$/.test(paste)){
      e.preventDefault();
      showMsg("Numbers only ❌");
    }
  });

});

document.addEventListener("DOMContentLoaded", loadCheckout);

