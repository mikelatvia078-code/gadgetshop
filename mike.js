function loginUser() {
    let email = document.getElementById("loginemail").value.trim();
    let password = document.getElementById("loginpassword").value.trim();
    if(email === "" || password === ""){
       alert('email or password cannot be blank');
       return;
    }
    let savedEmail = localStorage.getItem("email");
    let savedPassword = localStorage.getItem("password");

    // Check if details match
    if(email === savedEmail && password === savedPassword){

        alert("Login successful");

        document.getElementById("loginpage").style.display = "none";
        document.getElementById("Websitepage").style.display = "block";

    }else{

        alert("Wrong email or password");
        return;
    }

    document.getElementById("loginpage").style.display = "none";
    document.getElementById("Websitepage").style.display = "block";
}

function goToOTPPage() {
    let email = document.getElementById("registeremail").value.trim();
    let password  = document.getElementById("registerpassword").value.trim();
    let confirmpassword = document.getElementById("confirmpassword").value.trim();
    if(password !== confirmpassword ){
        alert("password do not match! ");
        return;
    }
    if(email === "" || password ==="" || confirmpassword ===""){
        alert("details are required");
        return;
    }
     if(password.length <6 ){
        alert("your password must be 6digit long");
        return;
    }
    document.getElementById("Registerpage").style.display = "none";
    document.getElementById("OTPpage").style.display = "block"; 
}

//generate otp
let generatedOTP;
function sendOTP(){
    let phone = document.getElementById("phone").value.trim();
    if(phone === ""){
    alert('input phone number');
    return
    }
generatedOTP = Math.floor(1000 + Math.random() * 8000); 
alert("Your otp is:" + generatedOTP);
    document.getElementById('message');
    "otp sent successfull";
}

function verifyOTP() {
let userOTP = document.getElementById("verifyotp").value.trim();
if(Number(userOTP) === generatedOTP){
        let email = document.getElementById("registeremail").value.trim();
        let password = document.getElementById("registerpassword").value.trim();

        // SAVE TO LOCAL STORAGE
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);
    alert("login successfull");
    document.getElementById("OTPpage").style.display = "none";

        document.getElementById("Websitepage").style.display = "block";
}else{
alert("wrong otp");
}}
 function goToRegisterPage(){

    document.getElementById("loginpage").style.display = "none";

    document.getElementById("Registerpage").style.display = "block";
}
let cart = [];

function addToCart(productName, price) {

    cart.push({
        name: productName,
        price: price
    });

    displayCart();
    alert("item added to cat successfully");
    
}

function displayCart() {

    let cartitems = document.getElementById("cartitems");

    let total = document.getElementById("total");

    let count = document.getElementById("cartcount");

    cartitems.innerHTML = "";

    let totalPrice = 0;

    count.innerHTML = cart.length;

    for (let i = 0; i < cart.length; i++) {

        totalPrice += cart[i].price;

        cartitems.innerHTML += `
        
        <li>
            ${cart[i].name} - Ksh ${cart[i].price}

            <button onclick="removeItem(${i})">
            Remove
            </button>
        </li>

        `;
    }

    total.innerHTML = totalPrice;
}

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}

function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty");

    } else {

        alert("Order placed successfully!");

        cart = [];

        displayCart();
    }
}
function subscribe() {

    let email = document.getElementById("subscribeemail").value;

    if(email === ""){
        alert("Please enter your email");
    }

    else{
        alert(email + " subscribed successfully" );
    }}
function toggleMenu(){
    document.getElementById("dropdownMenu").classList.toggle("show");
}

window.addEventListener("DOMContentLoaded", function () {
    const menu = document.getElementById("dropdownMenu");
    const button = document.querySelector(".dots-btn");

    document.addEventListener("click", function(event){
        if (!menu || !button) return;

        // If the menu is open, and the user clicked outside BOTH the menu and the button, close it
        if (menu.classList.contains("show") && !menu.contains(event.target) && !button.contains(event.target)) {
            menu.classList.remove("show");
        }
    });
});
function verifyPassKey() {
      let password = document.getElementById("nopassword").value;
    let confirm = document.getElementById("noconfirm").value;
 if(password === "" || confirm === "") {
        alert("Please fill all fields");
        return;
    }

    if(password !== confirm) {
        alert("Passwords do not match");
        return;
    }
    if(password.length <6 || confirm.length <6){
        alert("password must be six laters long");
        return;
    }

    alert("Password changed successfully");
      document.getElementById("Forgotpinpage").style.display="none";
      document.getElementById("loginpage").style.display="block";
    
}
function goToForgotPinPage(){
      document.getElementById("loginpage").style.display="none";
      document.getElementById("Forgotpinpage").style.display="block";
    
}
function login(){

    let loginEmail = document.getElementById("loginEmail").value;
    let loginPassword = document.getElementById("loginPassword").value;

    let savedEmail = localStorage.getItem("email");
    let savedPassword = localStorage.getItem("password");

    if(loginEmail === savedEmail && loginPassword === savedPassword){

        alert("Login successful");

    }else{

        alert("Wrong email or password");
    }
}

function changePassword(){

    let oldPassword = document.getElementById("oldPassword").value;
    let newPassword = document.getElementById("newPassword").value;

    let savedPassword = localStorage.getItem("password");

    if(oldPassword === savedPassword){

        if(newPassword.length < 6){
            alert("New password must be at least 6 characters");
            return;
        }

        localStorage.setItem("password", newPassword);

        alert("Password changed successfully");

    }else{

        alert("Old password is incorrect");
    }
}
