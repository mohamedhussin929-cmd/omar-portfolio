// Dark Mode
function toggleDarkMode(){
  document.body.classList.toggle("dark");
}

// Back to top
let btn = document.getElementById("topBtn");

window.onscroll = function(){
  if(window.scrollY > 300){
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

btn.onclick = function(){
  window.scrollTo({top:0, behavior:"smooth"});
};

// Form Validation
document.getElementById("form").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if(name === ""){
    document.getElementById("nameError").innerText = "Enter name";
    return;
  }

  if(email === ""){
    document.getElementById("emailError").innerText = "Enter email";
    return;
  }

  alert("Message Sent ✅");
});
const offers = document.querySelector('.offers-items');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let indexSlider = 0;

function slideOffer(n){
  const total = offers.children.length;
  indexSlider = (indexSlider + n + total) % total;
  offers.style.transform = `translateX(-${indexSlider * 100}%)`;
}

if(next){
next.onclick = () => slideOffer(1);
prev.onclick = () => slideOffer(-1);

setInterval(()=>slideOffer(1),3000);
}
let images = document.querySelectorAll(".gallery-img");
let popup = document.getElementById("popup");
let popupImg = document.getElementById("popupImg");
let closeBtn = document.getElementById("close");

images.forEach(img=>{
  img.onclick = ()=>{
    popup.style.display = "flex";
    popupImg.src = img.src;
  }
});

if(closeBtn){
closeBtn.onclick = ()=> popup.style.display = "none";
}