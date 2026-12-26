const statusText = document.querySelector("#status")
const table = document.querySelector("#table")
const rows = document.querySelector("#rows")
const dialog = document.querySelector("#confirm")
const reason = document.querySelector("#reason")
const reasonError = document.querySelector("#reason-error")
let flags = []
let listings = []
let removingId = null

// Saved copy first, otherwise the JSON file
async function load(name) {
    const saved = localStorage.getItem(name)
    if (saved) return JSON.parse(saved)
    const response = await fetch(`../data/${name}.json`)
    if (!response.ok) throw new Error(name)
    return response.json()
}

function cell(label, text) {
    const td = document.createElement("td")
    td.dataset.label = label
    td.textContent = text
    return td
}

function button(text, action) {
    const element = document.createElement("button")
    element.className = "btn"
    element.textContent = text
    element.addEventListener("click", action)
    return element
}

// status: "active" (keep) or "removed"
function decide(id, status, note) {
    const item = listings.find((l) => l.id === id)
    item.status = status
    if (note) item.removeReason = note
    flags.forEach((f) => { if (f.listingId === id) f.status = "closed" })
    localStorage.setItem("listings", JSON.stringify(listings))
    localStorage.setItem("flags", JSON.stringify(flags))
    render()
}

function render() {
    const open = flags.filter((f) => f.status === "open")
    const ids = [...new Set(open.map((f) => f.listingId))]

    rows.replaceChildren(...ids.map((id) => {
        const item = listings.find((l) => l.id === id)
        if (!item) return ""
        const reports = open.filter((f) => f.listingId === id)
        const row = document.createElement("tr")
        const actions = cell("Actions", "")
        actions.append(
            button("Keep", () => decide(id, "active")),
            button("Remove", () => {
                removingId = id
                reason.value = ""
                reasonError.hidden = true
                dialog.returnValue = ""
                document.querySelector("#confirm-title").textContent = `Remove ${item.title}?`
                dialog.showModal()
            })
        )
        row.append(
            cell("Item", item.title),
            cell("Reasons", reports.map((f) => `${f.reason} (${f.reporterName}, ${f.date})`).join("; ")),
            cell("Reports", reports.length),
            cell("Status", reports.length >= 3 ? "Hidden" : "To review"),
            actions
        )
        return row
    }))

    table.hidden = ids.length === 0
    statusText.textContent = ids.length ? `${ids.length} items to review` : "No reports to review."
}

document.querySelector("#confirm-form").addEventListener("submit", (event) => {
    if (event.submitter.value !== "ok") return
    if (!reason.value.trim()) {
        event.preventDefault()
        reasonError.hidden = false
        return
    }
    decide(removingId, "removed", reason.value.trim())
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
        [flags, listings] = await Promise.all([load("flags"), load("listings")])
        render()
    } catch (error) {
        statusText.textContent = "Could not load the reports. Use Live Server and reload the page."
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
