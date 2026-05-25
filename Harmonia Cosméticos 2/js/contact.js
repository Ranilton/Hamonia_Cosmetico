// ========================================
// PÁGINA CONTATO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleContactForm();
        });
    }
});

// ========================================
// ENVIAR FORMULÁRIO DE CONTATO
// ========================================

function handleContactForm() {
    const form = document.getElementById('contactForm');
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;

    // Validação básica
    if (!name || !email || !message) {
        alert('Por favor, preencha todos os campos');
        return;
    }

    // Aqui você poderia enviar os dados para um servidor
    console.log('Mensagem de contato:', { name, email, message });

    // Mostrar mensagem de sucesso
    showNotification('Mensagem enviada com sucesso! Responderemos em breve.');
    form.reset();
}
