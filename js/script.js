// Validación simple del formulario
document.getElementById('contactForm').addEventListener('submit', function(event) {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const reason = document.getElementById('reason').value.trim();

    if (!name || !email || !reason) {
        alert("Por favor, completa todos los campos.");
        event.preventDefault(); // Evita enviar el formulario
    } else {
        alert("Formulario enviado con éxito!");
    }
});
