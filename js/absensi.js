function sukses(text){
document.getElementById("hasil").innerText="NIS "+text+" berhasil absen";
}
let scanner=new Html5QrcodeScanner("reader",{fps:10,qrbox:250});
scanner.render(sukses);