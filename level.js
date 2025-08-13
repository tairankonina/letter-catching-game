const p = document.querySelector("p")
// שליפה של שם המשתמש הנוכחי מהלוקל סטורג'
let Uname = localStorage.getItem("currentUser");
if (Uname) {
    p.textContent = `${Uname} ${p.textContent} `; // מצרף את שם המשתמש
}

const bns = document.querySelectorAll("button")
for (let btn = 0; btn < bns.length; btn++) {
    bns[btn].addEventListener("click", () => {
        alert(`נבחר שלב ${btn + 1} `)
        localStorage.setItem("level", btn + 1)
        window.open("lo.html", "_self")
    })
}