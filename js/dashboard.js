let buku=JSON.parse(localStorage.getItem("buku"))||[];
document.getElementById("tb").innerText=buku.length;
let ctx=document.getElementById("grafik");
new Chart(ctx,{type:"bar",data:{labels:["Buku"],datasets:[{label:"Total",data:[buku.length]}]}});