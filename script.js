const btn=document.getElementById("plus");
const show=document.getElementById("one")
const btnMoins=document.getElementById("moins")
btn.addEventListener('click',()=>{
    show.style.display="block";
    btn.style.display="none"
    btnMoins.style.display="block"
    btnMoins.addEventListener('click',()=>{
       show.style.display="none";
       btn.style.display="block" 
       btnMoins.style.display="none"
       
    })
})
const btn2=document.getElementById("plus2");
const show2=document.getElementById("tow")
const btnMoins2=document.getElementById("moins2")
btn2.addEventListener('click',()=>{
    show2.style.display="block";
    btn2.style.display="none"
    btnMoins2.style.display="block"
    btnMoins2.addEventListener('click',()=>{
       show2.style.display="none";
       btn2.style.display="block" 
       btnMoins2.style.display="none"
       
    })
})
const btn3=document.getElementById("plus3");
const show3=document.getElementById("tree")
const btnMoins3=document.getElementById("moins3")
btn3.addEventListener('click',()=>{
    show3.style.display="block";
    btn3.style.display="none"
    btnMoins3.style.display="block"
    btnMoins3.addEventListener('click',()=>{
       show3.style.display="none";
       btn3.style.display="block" 
       btnMoins3.style.display="none"
       
    })
})
const btn4=document.getElementById("plus4");
const show4=document.getElementById("four")
const btnMoins4=document.getElementById("moins4")
btn4.addEventListener('click',()=>{
    show4.style.display="block";
    btn4.style.display="none"
    btnMoins4.style.display="block"
    btnMoins4.addEventListener('click',()=>{
       show4.style.display="none";
       btn4.style.display="block" 
       btnMoins4.style.display="none"
       
    })
})