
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


