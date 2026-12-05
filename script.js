
// MENU RESPONSIVO

const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");

// Abrir e fechar menu
menuBtn.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

// Fechar menu ao clicar em um link
const menuLinks = document.querySelectorAll("#navigation a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

    });

});


// FORMULÁRIO DE CONTATO

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Mensagem de confirmação
    alert(
        "Mensagem recebida! Configure um servidor para enviar o formulário."
    );

    // Limpa os campos
    contactForm.reset();

});
