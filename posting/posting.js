const form = document.querySelector("#sell")
const photo = document.querySelector("#Photo")
const name = document.querySelector("#Name")
const category = document.querySelector("#category")
const price = document.querySelector("#price")
const errorText = document.querySelector("#error")
const done = document.querySelector("#done")

class pError extends Error {
    constructor(message) {
        super(message)
        this.name = "pError"
    }
}

function validate() {
    if (!photo.files.length) throw new pError("Add a photo")
    if (!name.value.trim()) throw new pError("Enter a name")
    if (!category.value) throw new pError("Choose a category")
    if (!form.elements.condition.value) throw new pError("Choose a condition")
    if (Number(price.value) < 500) throw new pError("Price must be at least 500")
}

form.addEventListener("submit", (event) => {
    event.preventDefault()
    errorText.hidden = true
    try {
        validate()
        done.showModal()
        form.reset()
    } catch (error) {
        if (!(error instanceof pError)) throw error
        errorText.textContent = error.message
        errorText.hidden = false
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
