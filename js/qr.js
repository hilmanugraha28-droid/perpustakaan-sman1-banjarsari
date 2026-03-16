function buat(){
let nis=document.getElementById("nis").value;
document.getElementById("qrcode").innerHTML="";
new QRCode(document.getElementById("qrcode"),nis);
}