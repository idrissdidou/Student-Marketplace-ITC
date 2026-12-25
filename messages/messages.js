const conversations = [
    {
        id: "amina",
        name: "Amina Kaci",
        initials: "AK",
        tone: 0,
        status: "Online · replies quickly",
        unread: 0,
        time: "10:20",
        item: { title: "Arduino Uno kit", price: "3 200 DA" },
        preview: "Deal! Are you free tomorrow at 10:00 near the library?",
        messages: [
            { from: "them", text: "Hi! Is the Arduino Uno kit still available?", time: "10:12" },
            { from: "me", text: "Yes, it is. It comes with the USB cable and a breadboard.", time: "10:14" },
            { from: "them", text: "Great. Would you take 3 000 DA?", time: "10:15" },
            { from: "me", text: "I can do 3 000 DA if you pick it up on campus.", time: "10:18" },
            { from: "them", text: "Deal! Are you free tomorrow at 10:00 near the library?", time: "10:20" },
        ],
    },
    {
        id: "yacine",
        name: "Yacine Benali",
        initials: "YB",
        tone: 2,
        status: "Usually replies within an hour",
        unread: 1,
        time: "09:42",
        item: { title: "Casio fx-991 calculator", price: "2 500 DA" },
        preview: "Would you accept 2 000 DA?",
        messages: [
            { from: "me", text: "Hello! Thanks for your interest in the calculator.", time: "09:31" },
            { from: "them", text: "Hi, is the cover included?", time: "09:38" },
            { from: "them", text: "Would you accept 2 000 DA?", time: "09:42" },
        ],
    },
    {
        id: "sara",
        name: "Sara Mansouri",
        initials: "SM",
        tone: 1,
        status: "Offline",
        unread: 1,
        time: "Yesterday",
        item: { title: "Desk lamp", price: "1 100 DA" },
        preview: "Perfect, I'll take it. Can I collect it Thursday?",
        messages: [
            { from: "them", text: "Hi, does the desk lamp work with a normal bulb?", time: "16:05" },
            { from: "me", text: "Yes, standard E27 bulb. It's in good condition.", time: "16:12" },
            { from: "them", text: "Perfect, I'll take it. Can I collect it Thursday?", time: "16:15" },
        ],
    },
    {
        id: "karim",
        name: "Karim Taleb",
        initials: "KT",
        tone: 3,
        status: "Offline",
        unread: 0,
        time: "Mon",
        item: { title: "Analysis 1 textbook", price: "800 DA" },
        preview: "Thanks for the quick reply!",
        messages: [
            { from: "them", text: "Is the textbook still available?", time: "Mon 14:02" },
            { from: "me", text: "Yes, it's in like-new condition.", time: "Mon 14:10" },
            { from: "them", text: "Thanks for the quick reply!", time: "Mon 14:12" },
        ],
    },
]

const list = document.querySelector("#conversation-list")
const thread = document.querySelector("#thread")
const composer = document.querySelector("#composer")
const messageInput = document.querySelector("#message-input")
const unreadPill = document.querySelector("#unread-pill")
const chatAvatar = document.querySelector("#chat-avatar")
const chatName = document.querySelector("#chat-name")
const chatStatus = document.querySelector("#chat-status")
const listingTitle = document.querySelector("#listing-title")
const listingPrice = document.querySelector("#listing-price")
let activeId = conversations[0].id

const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]))

const activeConversation = () => conversations.find((item) => item.id === activeId)

function renderConversations() {
    list.innerHTML = conversations
        .map(
            (conversation) => `
        <li>
            <button class="conversation${conversation.id === activeId ? " active" : ""}${conversation.unread ? " unread" : ""}" type="button" data-id="${conversation.id}"${conversation.id === activeId ? ' aria-current="true"' : ""}>
                <span class="avatar tone-${conversation.tone}">${escapeHtml(conversation.initials)}</span>
                <span class="conversation-body">
                    <span class="conversation-top">
                        <span class="conversation-name">${escapeHtml(conversation.name)}</span>
                        <span class="conversation-time">${escapeHtml(conversation.time)}</span>
                    </span>
                    <span class="conversation-item">${escapeHtml(conversation.item.title)}</span>
                    <span class="conversation-preview">${escapeHtml(conversation.preview)}</span>
                </span>
                <span class="unread-dot"${conversation.unread ? "" : " hidden"}>${conversation.unread}</span>
            </button>
        </li>`
        )
        .join("")

    const totalUnread = conversations.reduce((sum, conversation) => sum + conversation.unread, 0)
    unreadPill.hidden = totalUnread === 0
    unreadPill.textContent = `${totalUnread} new`
}

function renderChat() {
    const conversation = activeConversation()
    chatAvatar.className = `avatar tone-${conversation.tone}`
    chatAvatar.textContent = conversation.initials
    chatName.textContent = conversation.name
    chatStatus.textContent = conversation.status
    listingTitle.textContent = conversation.item.title
    listingPrice.textContent = conversation.item.price

    thread.innerHTML =
        '<span class="thread-day">Today</span>' +
        conversation.messages
            .map(
                (message) => `
        <div class="bubble-row${message.from === "me" ? " mine" : ""}">
            <div class="bubble">${escapeHtml(message.text)}<time>${escapeHtml(message.time)}</time></div>
        </div>`
            )
            .join("")
    thread.scrollTop = thread.scrollHeight
}

function selectConversation(id) {
    const conversation = conversations.find((item) => item.id === id)
    if (!conversation) return
    activeId = id
    conversation.unread = 0
    renderConversations()
    renderChat()
}

list.addEventListener("click", (event) => {
    const button = event.target.closest(".conversation")
    if (!button) return
    selectConversation(button.dataset.id)
})

composer.addEventListener("submit", (event) => {
    event.preventDefault()
    const text = messageInput.value.trim()
    if (!text) return
    const conversation = activeConversation()
    const now = new Date()
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })
    conversation.messages.push({ from: "me", text, time })
    conversation.preview = text
    conversation.time = time
    messageInput.value = ""
    renderConversations()
    renderChat()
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

renderConversations()
renderChat()
