
// ===============================
// RESPONSIVE NAVIGATION MENU
// ===============================

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});


// ===============================
// CLOSE MENU AFTER CLICK LINK
// ===============================

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});


// ===============================
// SMOOTH SCROLLING
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function(e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute('href')
        );

        target.scrollIntoView({
            behavior: 'smooth'
        });

    });

});


// ===============================
// FORM VALIDATION
// ===============================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e){

    e.preventDefault();

    const name = document.getElementById('name').value.trim();

    const email = document.getElementById('email').value.trim();

    const message = document.getElementById('message').value.trim();

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === ''){
        alert('Nama tidak boleh kosong!');
        return;
    }

    if(!emailPattern.test(email)){
        alert('Masukkan email yang valid!');
        return;
    }

    if(message.length < 10){
        alert('Pesan minimal 10 karakter!');
        return;
    }

    alert('Pesan berhasil dikirim!');

    contactForm.reset();

});


// ===============================
// BACK TO TOP BUTTON
// ===============================

const backToTop =
document.getElementById('backToTop');

window.addEventListener('scroll', () => {

    if(window.scrollY > 300){
        backToTop.style.display = 'block';
    }else{
        backToTop.style.display = 'none';
    }

});

backToTop.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


// ===============================
// ACTIVE NAVBAR LINK
// ===============================

const sections =
document.querySelectorAll('section');

const navItems =
document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 120;

        const sectionHeight =
        section.clientHeight;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute('id');
        }

    });

    navItems.forEach(link => {

        link.classList.remove('active-link');

        if(
            link.getAttribute('href')
            === '#' + current
        ){
            link.classList.add('active-link');
        }

    });

});

