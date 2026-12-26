const status = document.querySelector("#status")
const latest = document.querySelector("#latest")

// Visitors log in first, then continue to the form
if (!localStorage.getItem("userId")) {
    document.querySelector("#sell").href = "login/login.html?next=sell"
}

function card(item) {
    const link = document.createElement("a")
    link.className = "item"
    link.href = `marketplace/search.html?q=${encodeURIComponent(item.title)}`
    const parts = [["div", "No photo", "photo"], ["h3", item.title], ["strong", `${item.price.toLocaleString("fr-FR")} DA`], ["span", item.condition]]
    parts.forEach(([tag, text, className]) => {
        const element = document.createElement(tag)
        element.textContent = text
        if (className) element.className = className
        link.append(element)
    })

    const img = new Image()
    img.alt = item.title
    img.onload = () => link.querySelector(".photo").replaceChildren(img)
    img.src = `assets/${encodeURIComponent(item.title)}.jpg`

    return link
}

async function start() {
    try {
        let items = JSON.parse(localStorage.getItem("listings"))
        if (!items) {
            const response = await fetch("data/listings.json")
            if (!response.ok) throw new Error("listings")
            items = await response.json()
        }
        const shown = items.filter((i) => i.status === "active")
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
            .slice(0, 4)
        latest.replaceChildren(...shown.map(card))
        status.textContent = shown.length ? "" : "No items yet."
    } catch (error) {
        status.textContent = "Could not load the items. Reload the page to try again."
    }
}
start()

// Theme toggle (persisted in localStorage; the head script applies it before paint)
const themeToggle = document.querySelector(".theme-toggle")
const root = document.documentElement

function applyTheme(theme) {
    root.dataset.theme = theme
    if (!themeToggle) return
    const dark = theme === "dark"
    themeToggle.setAttribute("aria-pressed", String(dark))
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode")
    themeToggle.title = dark ? "Switch to light mode" : "Switch to dark mode"
}

applyTheme(root.dataset.theme === "dark" ? "dark" : "light")
themeToggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark"
    try { localStorage.setItem("theme", next) } catch (e) {}
    applyTheme(next)
})
