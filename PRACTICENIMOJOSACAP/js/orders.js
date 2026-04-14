function loadOrders(){
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let container = document.getElementById("orders-list");

  if(orders.length === 0){
    container.innerHTML = `
      <div class="summary">
        <h3>No orders yet</h3>
        <p>Go to store to place an order.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = "";

  orders.reverse().forEach(order => {
    let itemsHTML = "";

    order.items.forEach(item => {
      itemsHTML += `
        <p>${item.name} x${item.qty || 1} = ₱${item.price}</p>
      `;
    });

    container.innerHTML += `
      <div class="summary">
        <h3>Order (${order.date})</h3>
        ${itemsHTML}
        <h4>Total: ₱${order.total}</h4>
      </div>
    `;
  });
}

//GO BACK 
function goBack(){
  window.location.href = "../pages/homepage.html";
}

//ORDERS SITE FEATURE
// LOAD PROFILE DATA
function loadProfile(){
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if(!user) return;

  const fullName = ((user.fname || "") + " " + (user.lname || "")).trim();
  document.getElementById("fullName").innerText = fullName || "—";
  document.getElementById("emailText").innerText = user.email || "—";

  if(user.phone){
    document.getElementById("phoneLabel").style.display = "";
    document.getElementById("phoneText").innerText = user.phone;
  }

  // show actual email in nav dropdown
  document.getElementById("userEmail").innerText = user.email || "user@email.com";

  loadAddresses();
}

// TOGGLE EDIT PROFILE
function toggleEditProfile(){
  const viewEl = document.getElementById("profileViewData");
  const editEl = document.getElementById("profileEditForm");
  const isEditing = editEl.style.display !== "none";

  if(isEditing){
    viewEl.style.display = "";
    editEl.style.display = "none";
    document.getElementById("editProfileBtn").innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      Edit`;
  } else {
    const user = JSON.parse(localStorage.getItem("loggedInUser")) || {};
    document.getElementById("fnameInput").value = user.fname || "";
    document.getElementById("lnameInput").value = user.lname || "";
    document.getElementById("emailInput").value = user.email || "";
    document.getElementById("phoneInput").value = user.phone || "";
    viewEl.style.display = "none";
    editEl.style.display = "";
    document.getElementById("editProfileBtn").innerHTML = `Cancel`;
  }
}

// SAVE PROFILE — syncs to both session and the persistent users array
function saveProfile(){
  let user = JSON.parse(localStorage.getItem("loggedInUser")) || {};
  const oldEmail = user.email;

  user.fname = document.getElementById("fnameInput").value.trim();
  user.lname = document.getElementById("lnameInput").value.trim();
  user.email = document.getElementById("emailInput").value.trim();
  user.phone = document.getElementById("phoneInput").value.trim();

  // Update session
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  // Sync back to the users array
  const users = JSON.parse(localStorage.getItem("sl_users")) || [];
  const idx = users.findIndex(u => u.email.toLowerCase() === oldEmail.toLowerCase());
  if(idx !== -1){
    users[idx] = { ...users[idx], ...user };
    localStorage.setItem("sl_users", JSON.stringify(users));

    // If email changed, migrate the orders key
    if(oldEmail.toLowerCase() !== user.email.toLowerCase()){
      const oldOrders = localStorage.getItem("orders_" + oldEmail);
      if(oldOrders) localStorage.setItem("orders_" + user.email, oldOrders);
      localStorage.removeItem("orders_" + oldEmail);
    }
  }

  loadProfile();
  toggleEditProfile();
}

// TOGGLE ADDRESS FORM
function toggleAddressForm(){
  const form = document.getElementById("addressForm");
  form.style.display = form.style.display === "none" ? "" : "none";
  if(form.style.display !== "none"){
    document.getElementById("addrInput").value = "";
    document.getElementById("cityInput").value = "";
  }
}

// SAVE ADDRESS
function saveAddress(){
  const addr = document.getElementById("addrInput").value.trim();
  const city = document.getElementById("cityInput").value.trim();

  if(!addr || !city){ alert("Please fill in both fields."); return; }

  let user = JSON.parse(localStorage.getItem("loggedInUser")) || {};
  user.addresses = user.addresses || [];
  user.addresses.push({ address: addr, city: city });
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  // Sync to users array
  const users = JSON.parse(localStorage.getItem("sl_users")) || [];
  const idx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
  if(idx !== -1){ users[idx].addresses = user.addresses; localStorage.setItem("sl_users", JSON.stringify(users)); }

  toggleAddressForm();
  loadAddresses();
}

// LOAD ADDRESSES
function loadAddresses(){
  const user = JSON.parse(localStorage.getItem("loggedInUser")) || {};
  const list = document.getElementById("addressList");
  const addresses = user.addresses || [];

  if(addresses.length === 0){
    list.innerHTML = `<div class="no-address">No addresses added</div>`;
    return;
  }

  list.innerHTML = addresses.map((a, i) => `
    <div class="address-item">
      <div class="address-item-text">
        <p>${a.address}</p>
        <p class="city-text">${a.city}</p>
      </div>
      <span class="remove-addr" onclick="removeAddress(${i})">✕</span>
    </div>
  `).join("");
}

// REMOVE ADDRESS
function removeAddress(index){
  let user = JSON.parse(localStorage.getItem("loggedInUser")) || {};
  user.addresses = user.addresses || [];
  user.addresses.splice(index, 1);
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  // Sync to users array
  const users = JSON.parse(localStorage.getItem("sl_users")) || [];
  const idx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
  if(idx !== -1){ users[idx].addresses = user.addresses; localStorage.setItem("sl_users", JSON.stringify(users)); }

  loadAddresses();
}

// 🔥 LOGOUT (CURRENT DEVICE)
function logout(){
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("loggedInUser");

  window.location.href = "../pages/login.html";
}

// 🔥 LOGOUT EVERYWHERE
function logoutAll(){
  localStorage.clear(); // clears all data

  alert("Signed out everywhere 🔒");

  window.location.href = "../pages/login.html";
}

// 🔥 SHOW VIEW FUNCTION
function showView(view){
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(view).classList.add("active");

  document.getElementById("ordersTab").classList.remove("active");
  document.getElementById("reviewsTab").classList.remove("active");
  document.getElementById("profileTab").classList.remove("active");

  if(view === "ordersView"){
    document.getElementById("ordersTab").classList.add("active");
  } else if(view === "reviewsView"){
    document.getElementById("reviewsTab").classList.add("active");
    renderReviews();
  } else {
    document.getElementById("profileTab").classList.add("active");
  }
}

// 🔥 RUN ON LOAD
document.addEventListener("DOMContentLoaded", () => {

  const userIcon = document.getElementById("userIcon");
  const dropdown = document.getElementById("dropdown");

  userIcon.onclick = () => {
    dropdown.classList.toggle("show");
  };

  showView("ordersView");
  loadProfile();
  renderOrders();

  // Refresh tracking display every 30 seconds
  setInterval(renderOrders, 30000);
});

// RENDER ORDERS — only show orders for the logged-in user
function renderOrders() {
  const container = document.getElementById("orders-list");
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!currentUser) {
    container.innerHTML = `<div class="empty-box"><h3>Not logged in</h3><p>Please sign in to view your orders.</p></div>`;
    return;
  }

  const orderKey = "orders_" + currentUser.email;
  const orders = JSON.parse(localStorage.getItem(orderKey)) || [];

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h3>No orders yet</h3>
        <p>Go to store to place an order.</p>
      </div>
    `;
    return;
  }

  // Load all tracking data once
  const allTracking = JSON.parse(localStorage.getItem('sl_order_tracking') || '{}');

  // Exclude delivered orders — they go to the Reviews tab
  const activeOrders = orders.filter(order => {
    const t = allTracking[order.id] || order.tracking || null;
    return !t || t.status !== 'COMPLETED';
  });

  if (activeOrders.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h3>No active orders</h3>
        <p>All your orders have been delivered. Check the <strong>Reviews</strong> tab!</p>
      </div>
    `;
    return;
  }

  // show newest first
  const sorted = [...activeOrders].reverse();

  container.innerHTML = sorted.map(order => {
    const itemsHTML = order.items.map(item => `
      <div class="order-item">
        <img src="${item.img}" class="order-img" onerror="this.style.display='none'">
        <div class="order-info">
          <p class="name">${item.name}</p>
          <p class="qty">x${item.qty || 1}</p>
        </div>
        <div class="order-price">₱${item.price * (item.qty || 1)}</div>
      </div>
    `).join("");

    const total    = order.total || order.items.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);
    const dateStr  = order.date ? new Date(order.date).toLocaleString('en-PH', {month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}) : '';

    // Merge tracking: prefer the live tracking object, fall back to embedded tracking saved by admin sync
    const tracking = allTracking[order.id] || order.tracking || null;
    const trackingHTML = buildTrackingHTML(tracking);

    return `
      <div class="order-card">
        <div class="order-header">Order • ${dateStr}</div>
        ${itemsHTML}
        <div class="order-divider"></div>
        <div class="order-total"><span>Total</span><span>₱${total}</span></div>
        ${trackingHTML}
      </div>
    `;
  }).join("");
}

/* ── REVIEWS TAB ─────────────────────────── */

function renderReviews() {
  const container  = document.getElementById("reviews-list");
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!currentUser) { container.innerHTML = `<div class="empty-box"><h3>Not logged in</h3></div>`; return; }

  const orderKey    = "orders_" + currentUser.email;
  const orders      = JSON.parse(localStorage.getItem(orderKey)) || [];
  const allTracking = JSON.parse(localStorage.getItem('sl_order_tracking') || '{}');
  const savedReviews = JSON.parse(localStorage.getItem('reviews_' + currentUser.email) || '{}');

  // Only delivered orders
  const delivered = orders.filter(order => {
    const t = allTracking[order.id] || order.tracking || null;
    return t && t.status === 'COMPLETED';
  }).reverse();

  if (delivered.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h3>No delivered orders yet</h3>
        <p>Once your order is delivered, you can leave a review here.</p>
      </div>`;
    return;
  }

  container.innerHTML = delivered.map(order => {
    const dateStr   = order.date ? new Date(order.date).toLocaleString('en-PH', {month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}) : '';
    const total     = order.total || order.items.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);
    const review    = savedReviews[order.id] || null;
    const itemsHTML = order.items.map(item => `
      <div class="order-item">
        <img src="${item.img}" class="order-img" onerror="this.style.display='none'">
        <div class="order-info">
          <p class="name">${item.name}</p>
          <p class="qty">x${item.qty || 1}</p>
        </div>
        <div class="order-price">₱${item.price * (item.qty || 1)}</div>
      </div>`).join("");

    const reviewSection = review
      ? `<div class="review-submitted">
           <div class="review-stars-display">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
           <p class="review-comment-display">"${review.comment}"</p>
           <p class="review-date">Reviewed on ${new Date(review.date).toLocaleDateString('en-PH', {month:'short',day:'numeric',year:'numeric'})}</p>
         </div>`
      : `<div class="review-form" id="review-form-${order.id}">
           <p class="review-form-label">How was your order?</p>
           <div class="star-rating" id="stars-${order.id}">
             ${[1,2,3,4,5].map(n => `<span class="star" data-value="${n}" onclick="setRating('${order.id}', ${n})">☆</span>`).join("")}
           </div>
           <textarea class="review-textarea" id="text-${order.id}" placeholder="Share your experience..."></textarea>
           <button class="review-submit-btn" onclick="submitReview('${order.id}')">Submit Review</button>
         </div>`;

    return `
      <div class="order-card" id="review-card-${order.id}">
        <div class="order-header">Delivered • ${dateStr}</div>
        ${itemsHTML}
        <div class="order-divider"></div>
        <div class="order-total"><span>Total</span><span>₱${total}</span></div>
        <div class="order-divider"></div>
        ${reviewSection}
      </div>`;
  }).join("");
}

/* Store selected rating per order */
const _selectedRating = {};

function setRating(orderId, value) {
  _selectedRating[orderId] = value;
  const stars = document.querySelectorAll(`#stars-${orderId} .star`);
  stars.forEach((s, i) => {
    s.textContent = i < value ? '★' : '☆';
    s.classList.toggle('selected', i < value);
  });
}

function submitReview(orderId) {
  const rating  = _selectedRating[orderId] || 0;
  const comment = document.getElementById('text-' + orderId)?.value.trim();

  if (!rating)   { alert("Please select a star rating."); return; }
  if (!comment)  { alert("Please write a short review."); return; }

  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!currentUser) return;

  const key     = 'reviews_' + currentUser.email;
  const reviews = JSON.parse(localStorage.getItem(key) || '{}');
  reviews[orderId] = { rating, comment, date: new Date().toISOString() };
  localStorage.setItem(key, JSON.stringify(reviews));

  // Re-render to show the submitted review
  renderReviews();
}

/* ── END REVIEWS ─────────────────────────── */

/* Build the delivery tracking stepper HTML for one order */
function buildTrackingHTML(tracking) {
  if (!tracking) return '';

  const STEPS = [
    { key: 'placed',           label: 'Order Placed',   icon: '📦' },
    { key: 'assigning',        label: 'Finding Driver',  icon: '🔍' },
    { key: 'on_going',         label: 'On the Way',      icon: '🛵' },
    { key: 'picked_up',        label: 'Picked Up',       icon: '✅' },
    { key: 'completed',        label: 'Delivered',       icon: '🎉' }
  ];

  // Map Lalamove status → step index
  const statusToStep = {
    ASSIGNING_DRIVER: 1,
    ON_GOING:         2,
    PICKED_UP:        3,
    COMPLETED:        4,
    CANCELED:         -1,
    REJECTED:         -1,
    EXPIRED:          -1
  };

  const currentStep = statusToStep[tracking.status] ?? 1;
  const isCancelled = currentStep === -1;

  let stepsHTML = '';
  if (isCancelled) {
    stepsHTML = `<div class="tracking-cancelled">Delivery cancelled (${tracking.status.toLowerCase()})</div>`;
  } else {
    stepsHTML = `<div class="delivery-stepper">` +
      STEPS.map((step, idx) => {
        const done   = idx < currentStep;
        const active = idx === currentStep;
        return `<div class="step ${done ? 'done' : ''} ${active ? 'active' : ''}">
          <div class="step-icon">${done ? '✓' : step.icon}</div>
          <div class="step-label">${step.label}</div>
        </div>`;
      }).join('') +
    `</div>`;
  }

  const driverHTML = tracking.driver ? `
    <div class="tracking-driver">
      <div class="driver-info">
        <strong>${tracking.driver.name}</strong>
        <span>${tracking.driver.phone} &nbsp;·&nbsp; ${tracking.driver.plate}</span>
      </div>
    </div>` : '';

  const linkHTML = tracking.shareLink
    ? `<a class="tracking-link" href="${tracking.shareLink}" target="_blank">📍 Track on Map</a>`
    : '';

  return `
    <div class="tracking-section">
      <div class="tracking-title">Delivery Status</div>
      ${stepsHTML}
      ${driverHTML}
      ${linkHTML}
    </div>`;
}
