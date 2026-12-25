// Front-end demo only: a real check has to happen on a server.
const DEMO_CODE = "482913"
const $ = (selector) => document.querySelector(selector)
const code = $(".code")
const digits = [...code.querySelectorAll("input")]
const timer = $("#timer")
const errorText = $("#error")
const resend = $("#resend")
let expiresAt, resendAt

function showError(message) {
    errorText.textContent = message
    errorText.hidden = !message
    code.classList.toggle("wrong", Boolean(message))
}

function newCode() {
    expiresAt = Date.now() + 10 * 60 * 1000
    resendAt = Date.now() + 30 * 1000
    digits.forEach((input) => (input.value = ""))
    showError("")
    digits[0].focus()
    tick()
}

function tick() {
    const left = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000))
    const wait = Math.max(0, Math.ceil((resendAt - Date.now()) / 1000))
    const mm = String(Math.floor(left / 60)).padStart(2, "0")
    const ss = String(left % 60).padStart(2, "0")
    timer.textContent = left ? `The code expires in ${mm}:${ss}` : "The code has expired"
    resend.disabled = wait > 0
    resend.textContent = wait ? `Resend code in ${wait} s` : "Resend code"
}

// Spreads typed or pasted digits over the boxes, starting at one of them
function fill(start, value) {
    const chars = value.replace(/\D/g, "").slice(0, digits.length - start)
    digits[start].value = ""
    ;[...chars].forEach((char, i) => (digits[start + i].value = char))
    if (chars) digits[Math.min(start + chars.length, digits.length - 1)].focus()
}

digits.forEach((input, i) => {
    input.addEventListener("input", () => {
        showError("")
        fill(i, input.value)
    })
    input.addEventListener("focus", () => input.select())
    input.addEventListener("keydown", (event) => {
        if (event.key === "Backspace" && !input.value && i > 0) {
            event.preventDefault()
            digits[i - 1].value = ""
            digits[i - 1].focus()
        }
    })
    input.addEventListener("paste", (event) => {
        event.preventDefault()
        fill(i, event.clipboardData.getData("text"))
    })
})

$("#verify").addEventListener("submit", (event) => {
    event.preventDefault()
    const entered = digits.map((input) => input.value).join("")
    if (Date.now() >= expiresAt) return showError("That code has expired. Resend a new one.")
    if (entered.length < 6) return showError("Enter all 6 digits.")
    if (entered !== DEMO_CODE) return showError("That code is not correct. Try again.")
    $("#step").hidden = true
    $("#verified").hidden = false
})

resend.addEventListener("click", newCode)
$("#change").addEventListener("click", () => {
    $("#change-form").hidden = false
    $("#new-email").focus()
})
$("#change-form").addEventListener("submit", (event) => {
    event.preventDefault()
    $("#email").textContent = $("#new-email").value
    $("#change-form").hidden = true
    newCode()
})

setInterval(tick, 500)
newCode()
