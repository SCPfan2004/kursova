// Підсвічування поточного розділу меню (резервно до aria-current, що ставиться на сервері)
document.querySelectorAll("nav a").forEach((a) => {
    if (a.getAttribute("href") === location.pathname.split("/").pop() || (a.getAttribute("href") === "index.html" && location.pathname.endsWith("/")))
        a.setAttribute("aria-current", "page");
});
