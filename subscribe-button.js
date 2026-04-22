const subscribeBtn = document.getElementById("subscribeBtn");
const message = document.getElementById("message");

subscribeBtn.addEventListener("click", () => {
  subscribeBtn.innerText = "Subscribed";
  setTimeout(() => alert(message.classList.remove("hidden")), 3000);
});

/*classList.remove() ลบ class ที่ชื่อ hidden ออก 
ทำให้คำสั่งของ CSS ที่บอกให้ซ่อนไว้ไม่เกิดผล ขอความเลยออกมา 
*/
