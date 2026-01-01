        // contact form 
        const contactForm = document.getElementById('contactForm');
        const formStatus = document.getElementById('form-status');

        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            // validation 
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !message) {
                formStatus.textContent = 'Please fill out all required fields.';
                formStatus.className = 'error-message';
                return;
            }
            
            
            formStatus.textContent = 'Sending your message...';
            formStatus.className = ''; 

            setTimeout(() => {
                
                formStatus.textContent = 'Your message has been sent successfully! We will get back to you shortly.';
                formStatus.className = 'success-message';
                contactForm.reset(); // clear the form
            }, 2000);
        });