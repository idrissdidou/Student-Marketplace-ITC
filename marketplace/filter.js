const search = document.querySelector("#search")
const sort = document.querySelector("#sort")
const filters = document.querySelector("#filters")
const list = document.querySelector(".items")
const count = document.querySelector("#count")
const empty = document.querySelector("#empty")
const boxes = [...document.querySelectorAll(".box")]   // original order = newest first

const checked = (name) =>
    [...filters.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value)

function update() {
    const text = search.value.trim().toLowerCase();
    const categories = checked("category")
    const conditions = checked("condition")
    const min = Number(filters.elements.min.value || 0)
    const max = Number(filters.elements.max.value || Infinity)
    let shown = 0

    boxes.forEach((box) => {
        const title = box.querySelector("h2").textContent.toLowerCase();
        const { category, condition } = box.dataset
        const price = Number(box.dataset.price)
        box.hidden = !(
            title.includes(text) &&
            (!categories.length || categories.includes(category)) &&
            (!conditions.length || conditions.includes(condition)) &&
            price >= min && price <= max
        )
        if (!box.hidden) shown++
    })

    const sorted = [...boxes]
    if (sort.value === "price-l") sorted.sort((a, b) => a.dataset.price - b.dataset.price)
    if (sort.value === "price-h") sorted.sort((a, b) => b.dataset.price - a.dataset.price)
    list.append(...sorted)

    count.textContent = `${shown} ${shown === 1 ? "item" : "items"}`
    empty.hidden = shown > 0
}

search.addEventListener("input", update)
sort.addEventListener("change", update)
filters.addEventListener("input", update)
filters.addEventListener("submit", (event) => event.preventDefault())
// "reset" fires before the fields are cleared, so wait one tick
filters.addEventListener("reset", () => {
    search.value = ""
    setTimeout(update)
})
// Values sent by the landing page
const params = new URLSearchParams(location.search)
search.value = params.get("q") || ""
filters.querySelectorAll('input[name="category"]').forEach((input) => {
    input.checked = input.value === params.get("category")
})
update()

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

boxes.forEach((box) => {
    const title = box.querySelector("h2").textContent.trim()
    const img = new Image()
    img.alt = title
    img.onload = () => box.querySelector(".photo").replaceChildren(img)
    img.src = `../assets/${encodeURIComponent(title)}.jpg`
})
