const form = document.querySelector("#login")
const errorText = document.querySelector("#error")

function showError(message) {
    errorText.textContent = message
    errorText.hidden = false
}

form.addEventListener("submit", async (event) => {
    event.preventDefault()
    errorText.hidden = true
    const email = document.querySelector("#email").value.trim().toLowerCase()
    const password = document.querySelector("#password").value

    try {
        const response = await fetch("../data/users.json")
        if (!response.ok) throw new Error("users.json not found")
        const users = await response.json()
        const user = users.find((u) => u.email === email && u.password === password)
        if (!user) return showError("Wrong email or password")

        localStorage.setItem("userId", user.id)
        localStorage.setItem("role", user.role)
        if (new URLSearchParams(location.search).get("next") === "sell") return (location.href = "../posting/listing_post.html")
        location.href = user.role === "admin" ? "../flags/flags.html" : "../marketplace/search.html"
    } catch (error) {
        showError("Could not load accounts. Open the project with Live Server.")
    }
})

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
