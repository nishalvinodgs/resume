document.addEventListener('DOMContentLoaded',()=>{
const printBtn=document.getElementById('printBtn');
if(printBtn) printBtn.onclick=()=>window.print();
document.querySelectorAll('.nav-links a').forEach(link=>{
link.addEventListener('click',()=>{
document.querySelectorAll('.nav-links a').forEach(l=>l.classList.remove('active'));
link.classList.add('active');
});
});
});
