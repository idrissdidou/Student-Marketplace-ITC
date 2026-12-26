// Shared by every page: admin links and Log in / Log out
if (localStorage.getItem("role") === "admin") {
    document.querySelectorAll("[data-admin]").forEach((element) => (element.hidden = false))
}

const account = document.querySelector("#account")
if (account && localStorage.getItem("userId")) {
    account.textContent = "Log out"
    account.addEventListener("click", () => {
        localStorage.removeItem("userId")
        localStorage.removeItem("role")
    })
}
