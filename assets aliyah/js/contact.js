/*==================== EMAIL JS ====================*/
const contactForm = document.getElementById('contact-form'),
  contactName = document.getElementById('contact-name'),
  contactEmail = document.getElementById('contact-email'),
  contactSubject = document.getElementById('contact-subject'),
  contactMessage = document.getElementById('contact-message'),
  message = document.getElementById('message');

const sendEmail = (e) => {
  e.preventDefault();

  if ( 
    contactName.value === '' || 
    contactEmail.value === "" || 
    contactSubject.value === '' || 
    contactMessage.value === '' 
   ) {
     message.textContent = 'Tulis semua kolom input';
     message.classList.add('color-red');

     setTimeout(() => {
        message.textContent = '';
     }, 3000);
   } else {
     emailjs
     .sendForm(
        'service_7je35f9', 
        'template_tr4qj9p', 
        '#contact-form', 
        'jna330VIzGIdcFq4K'
    )
    .then(
     () => {
    message.textContent = 'Message sent ✔';
    message.classList.add('color-first');

    setTimeout(() => {
        message.textContent = '';
     }, 5000);
   },
   (error) => {
    alert('OMAGAA! ADA KESALAHAN...', error);
   }
  );

  contactName.value = '';
  contactEmail.value = '';
  contactSubject.value = '';
  contactMessage.value = '';

 }  
};

contactForm.addEventListener('submit', sendEmail);


