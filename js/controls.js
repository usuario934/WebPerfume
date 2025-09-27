const icon_menu = document.querySelector("#icon-menu")
const navbar = document.querySelector("nav")
const menu_sidebar = document.querySelector("aside")
const smoke = document.querySelector(".smoke")

icon_menu.addEventListener("click", () => {
    console.log(menu_sidebar)

    menu_sidebar.classList.toggle("toggle-side")
    navbar.classList.toggle('toggle-navbar')
    smoke.classList.toggle('toggle-smoke')

})