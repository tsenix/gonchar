(() => {
    "use strict";
    const buttonMenu = document.querySelector(".header__burger");
    const menu = document.querySelector(".menu");
    const header = document.querySelector(".header");
    buttonMenu.addEventListener("click", (() => {
        menu.classList.toggle("active");
        header.classList.toggle("active");
        document.documentElement.classList.toggle("lock");
    }));
    window.addEventListener("scroll", (() => {
        if (window.scrollY >= 50) header.classList.add("scrolled"); else header.classList.remove("scrolled");
    }));
    const infoBody = document.querySelector(".info__body");
    if (infoBody) {
        const infoTables = infoBody.querySelectorAll("table");
        infoTables.forEach((table => {
            const wrapper = document.createElement("div");
            wrapper.className = "info__table";
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        }));
        const headers = infoBody.querySelectorAll("h1");
        headers.forEach(((header, index) => {
            if (index === 0) header.classList.add("info__title");
        }));
    }
    const control = document.querySelector(".product__control");
    if (control) {
        const button = control.querySelector(".product__button");
        button.addEventListener("click", (e => {
            e.stopPropagation();
            control.classList.toggle("active");
        }));
        document.addEventListener("click", (e => {
            if (!e.target.closest(".product__control") || e.target.closest(".product__phone") || e.target.closest(".product__social")) control.classList.remove("active");
        }));
    }
})();