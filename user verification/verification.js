const emailForm = document.querySelector("#email-form")
const codeForm = document.querySelector("#code-form")
const email = document.querySelector("#email")
const codeInput = document.querySelector("#code")
const emailError = document.querySelector("#email-error")
const codeError = document.querySelector("#code-error")
let code = ""

function showError(element, message) {
    element.textContent = message
    element.hidden = !message
}

emailForm.addEventListener("submit", (event) => {
    event.preventDefault()
    if (!email.value || !email.checkValidity()) return showError(emailError, "Enter a valid email")
    showError(emailError, "")
    code = String(Math.floor(100000 + Math.random() * 900000))
    document.querySelector("#demo").textContent = `Demo code for ${email.value}: ${code}`
    emailForm.hidden = true
    codeForm.hidden = false
    codeInput.focus()
})

codeForm.addEventListener("submit", (event) => {
    event.preventDefault()
    if (codeInput.value.trim() !== code) return showError(codeError, "Wrong code. Try again.")
    showError(codeError, "")
    try { localStorage.setItem("verifiedEmail", email.value) } catch (e) {}
    document.querySelector("#done").showModal()
})

document.querySelector("#change").addEventListener("click", () => {
    codeForm.reset()
    showError(codeError, "")
    codeForm.hidden = true
    emailForm.hidden = false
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
