/* ---- MULTI-USER HELPERS ---- */
function getUsers(){
  return JSON.parse(localStorage.getItem("sl_users")) || [];
}
function saveUsers(users){
  localStorage.setItem("sl_users", JSON.stringify(users));
}

// Migrate any account stored in the old single-user "user" key into sl_users
function migrateOldAccount(){
  const old = JSON.parse(localStorage.getItem("user"));
  if(!old || !old.email) return;
  const users = getUsers();
  const already = users.find(u => u.email.toLowerCase() === old.email.toLowerCase());
  if(!already){
    users.push({ fname: old.fname||"", lname: old.lname||"", email: old.email, password: old.password||"", phone: old.phone||"", addresses: old.addresses||[] });
    saveUsers(users);
  }
}

function findUser(email){
  migrateOldAccount(); // ensure old accounts are visible before searching
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}

/* MESSAGE */
function showMsg(text){
  const msg = document.getElementById("msg");
  msg.innerText = text;
  msg.classList.add("show");
  setTimeout(()=> msg.classList.remove("show"), 2500);
}

/* REGISTER */
function register(){
  const fname    = document.getElementById("fname").value.trim();
  const lname    = document.getElementById("lname").value.trim();
  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if(!fname || !lname || !email || !password){
    showMsg("Fill all fields");
    return;
  }

  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    showMsg("Invalid email format");
    return;
  }

  if(password.length < 6){
    showMsg("Password must be at least 6 characters");
    return;
  }

  const users = getUsers();

  if(users.find(u => u.email.toLowerCase() === email.toLowerCase())){
    showMsg("Email already registered");
    return;
  }

  const newUser = { fname, lname, email, password, phone:"", addresses:[] };
  users.push(newUser);
  saveUsers(users);

  showMsg("Account created!");
  setTimeout(()=>{ window.location.href = "login.html"; }, 1500);
}

/* LOGIN */
function login(){
  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const user = findUser(email);

  if(!user){
    showMsg("No account found");
    return;
  }

  if(user.password !== password){
    showMsg("Invalid credentials");
    return;
  }

  // Store the full up-to-date user record (includes profile edits, addresses, etc.)
  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  showMsg("Login successful");
  setTimeout(()=>{ window.location.href = "homepage.html"; }, 1200);
}

/* NAV */
function goToRegister(){
  window.location.href = "../pages/register.html";
}

function goToLogin(){
  window.location.href = "../pages/login.html";
}

/* FORGOT */
function forgotPassword(){
  showMsg("Redirecting...");
  setTimeout(()=>{
    window.location.href = "../pages/forgot.html";
  }, 800);
}

function goBack(){
  window.location.href = "../pages/homepage.html";
}
