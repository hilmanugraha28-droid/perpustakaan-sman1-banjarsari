function login(){
let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;
if(u=="admin" && p=="123"){
localStorage.setItem("login","true");
window.location="dashboard.html";
}else{
alert("Login gagal");
}
}