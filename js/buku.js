let buku=JSON.parse(localStorage.getItem("buku"))||[];
function tampil(){
let t=document.getElementById("tabel");
t.innerHTML="";
buku.forEach((b,i)=>{
t.innerHTML+=`<tr>
<td>${b.judul}</td>
<td>${b.pengarang}</td>
<td>${b.stok}</td>
<td><button onclick="hapus(${i})">Hapus</button></td>
</tr>`;
});
}
function tambah(){
let j=document.getElementById("judul").value;
let p=document.getElementById("pengarang").value;
let s=document.getElementById("stok").value;
buku.push({judul:j,pengarang:p,stok:s});
localStorage.setItem("buku",JSON.stringify(buku));
tampil();
}
function hapus(i){
buku.splice(i,1);
localStorage.setItem("buku",JSON.stringify(buku));
tampil();
}
tampil();