// Display Menu in Navbar 
let icon  = document.querySelector('nav .fa-bars');
function DisplayMenu(){
    let ul = document.querySelector('nav ul');
    ul.style.transform = 'translateX(0px)';
}
icon.addEventListener('click',DisplayMenu);
// Hide Menu in Navbar 
let Hideicon = document.querySelector('nav .fa-x');
function HideMenu(){
    let ul = document.querySelector('nav ul');
    ul.style.transform = 'translateX(250px)';
}
Hideicon.addEventListener('click',HideMenu);
// Update Year in Footer
function UpdateYearFooter(){
    let date = new Date;
    let thisYear = date.getFullYear();
    let paragraphe = document.querySelector(".footer-bottom p");
    paragraphe.innerHTML = `© ${thisYear}. Tous droits réservés | Créé par Salah-Eddine`
    console.log(thisYear);
}
UpdateYearFooter();



