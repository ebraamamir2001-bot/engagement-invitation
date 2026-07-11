const d=new Date("2026-08-05T19:00:00");
setInterval(()=>{let x=d-new Date();if(x<0)return;let days=Math.floor(x/86400000);document.getElementById("cd").innerText="متبقي "+days+" يوم";},1000);
function submitForm(e){e.preventDefault();document.getElementById("msg").innerText="شكراً "+name.value+"، تم تسجيل طلب الحضور (يلزم ربط Google Sheets لحفظ البيانات).";}
