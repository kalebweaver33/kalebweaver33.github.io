const siteTitle = "Kaleb J. Weaver's Krafty Weasel ✦ WEB115 ✦ ";
const defaultPage = "home";

// Every page that has a file in components/ (same names as the old pages)
const pages = [
    "home", "about", "introduction", "contract", "brand", "fccfsjs_outline",
    "fizzbuzz0", "fizzbuzz1", "fizzbuzz2", "fizzbuzz3", "fizzbuzz4", "introform"
];

// Turn a link's href into a page name, or null if it isn't one of our pages
function pageFromHref(href) {
    if (!href || href.includes("/")) {
        return null;
    }
    const file = href.split("#")[0];
    if (file === "index2.html") {
        return "home";
    }
    const name = file.replace(".html", "");
    return pages.includes(name) ? name : null;
}

async function loadPage(name, push) {
    if (!pages.includes(name)) {
        name = defaultPage;
    }

    const response = await fetch("components/" + name + ".html");
    if (!response.ok) {
        return;
    }

    // Pull the main element out of the component and swap it in
    const doc = new DOMParser().parseFromString(await response.text(), "text/html");
    const newMain = doc.querySelector("main");
    document.querySelector("main").replaceWith(newMain);

    // Title = h1 + divider + h2
    document.title = siteTitle + newMain.querySelector("h2").textContent;

    // Put the page in the URL (index2.html?page=introduction)
    if (push) {
        history.pushState({}, "", "?page=" + name);
    }

    // Scripts inside a loaded main don't run on their own, so run the one named in data-script
    const src = newMain.dataset.script;
    if (src) {
        const js = await (await fetch(src)).text();
        new Function(js)();
    }
}

function requestedPage() {
    return new URLSearchParams(location.search).get("page") || defaultPage;
}

// Menu clicks (works even though the header loads after this script)
document.addEventListener("click", function (event) {
    const link = event.target.closest("a");
    if (!link) {
        return;
    }
    const name = pageFromHref(link.getAttribute("href"));
    if (!name) {
        return;
    }
    event.preventDefault();
    loadPage(name, true);
});

// Back and forward buttons
window.addEventListener("popstate", function () {
    loadPage(requestedPage(), false);
});

// First load, which also makes bookmarks work
loadPage(requestedPage(), false);
