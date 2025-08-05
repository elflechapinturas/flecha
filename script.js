const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click" , () => {
    // menu visitado
    document.body.classList.toggle("show-mobile-menu");
})

// botton de cerrar
 menuCloseButton.addEventListener("click", () => menuOpenButton.click ());


