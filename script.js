const navbar = document.getElementById('navbar');
const menu = document.getElementById('menu');
const hamburger = document.getElementById('hamburger');

document.addEventListener('scroll', ()=>{

    if(window.scrollY > 0){
        navbar.classList.add('navbar-styling');
    }

    else{
        navbar.classList.remove('navbar-styling');
             
    }
});

hamburger.addEventListener('click', ()=>{
    menu.classList.toggle('translate-x-0');
})







 var typed = new Typed('#typing', {
      strings: ['Developer', 'Freelancer', 'Designer', 'Photographer', 'coder'],
      typeSpeed: 50,
      loop: true,
      backDelay:3000,
      showCursor: false,
    });