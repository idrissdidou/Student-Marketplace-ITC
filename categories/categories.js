const statusText = document.querySelector("#status")
const list = document.querySelector("#list")
const addForm = document.querySelector("#add")
const newName = document.querySelector("#new-name")
let categories = []
let listings = []

// Saved copy first, otherwise the JSON file
async function load(name) {
    const saved = localStorage.getItem(name)
    if (saved) return JSON.parse(saved)
    const response = await fetch(`../data/${name}.json`)
    if (!response.ok) throw new Error(name)
    return response.json()
}

function save(message) {
    localStorage.setItem("categories", JSON.stringify(categories))
    render()
    statusText.textContent = message
}

// Empty names and duplicates are not allowed
function nameProblem(name, ignore) {
    if (!name) return "Enter a category name."
    const taken = categories.some((c) => c !== ignore && c.name.toLowerCase() === name.toLowerCase())
    return taken ? "This category already exists." : ""
}

function button(text, action) {
    const element = document.createElement("button")
    element.type = "button"
    element.className = "btn"
    element.textContent = text
    element.addEventListener("click", action)
    return element
}

function render() {
    list.replaceChildren(...categories.map((category) => {
        const count = listings.filter((l) => l.categoryId === category.id && l.status !== "removed").length
        const used = listings.some((l) => l.categoryId === category.id)

        const input = document.createElement("input")
        input.value = category.name
        input.setAttribute("aria-label", `Name of ${category.name}`)

        const info = document.createElement("span")
        info.textContent = `${count} items${category.active ? "" : ", disabled"}`

        const rename = button("Rename", () => {
            const name = input.value.trim()
            const problem = nameProblem(name, category)
            if (problem) return (statusText.textContent = problem)
            category.name = name
            save("Category renamed.")
        })
        const toggle = button(category.active ? "Disable" : "Enable", () => {
            category.active = !category.active
            save(`${category.name} ${category.active ? "enabled" : "disabled"}.`)
        })
        const remove = button("Delete", () => {
            if (!confirm(`Delete ${category.name}?`)) return
            categories = categories.filter((c) => c !== category)
            save("Category deleted.")
        })
        remove.disabled = used
        if (used) remove.title = "A category with items cannot be deleted"

        const row = document.createElement("li")
        row.append(input, info, rename, toggle, remove)
        return row
    }))
    statusText.textContent = ""
}

addForm.addEventListener("submit", (event) => {
    event.preventDefault()
    const name = newName.value.trim()
    const problem = nameProblem(name)
    if (problem) return (statusText.textContent = problem)
    categories.push({ id: String(Date.now()), name, active: true })
    newName.value = ""
    save("Category added.")
})

async function start() {
    const role = localStorage.getItem("role")
    if (!role) {
        location.href = "../login/login.html"
        return
    }
    if (role !== "admin") {
        statusText.textContent = "Access denied. This page is for admins."
        return
    }
    try {
        [categories, listings] = await Promise.all([load("categories"), load("listings")])
        addForm.hidden = false
        render()
    } catch (error) {
        statusText.textContent = "Could not load the categories. Use Live Server and reload the page."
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
