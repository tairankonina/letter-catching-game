const Uname = document.querySelector('#name');
const Upas = document.querySelector('#pas');
Upas.placeholder = "לפחות 8 תווים";
let users = [];
let str;
str = localStorage.getItem('userslocalStorage');
if (str != null)
    users = JSON.parse(str);

document.querySelector('#btnLogIn').addEventListener('click', () => {
    // בדוק אם הסיסמה תקינה
    if (Upas.value.length <= 8 || !/[a-zA-Z]/.test(Upas.value) || !/[0-9]/.test(Upas.value)) {
        alert("סיסמה לא תקינה. על הסיסמה להיות מורכבת ממספרים ואותיות ולהיות באורך של לפחות 8 תווים.");
        return; // יוצא מהפונקציה אם הסיסמה לא תקינה
    }

    let i = 0;
    // חפש אם המשתמש קיים
    for (; i < users.length && (users[i].name != Uname.value || users[i].pas != Upas.value); i++);

    if (i == users.length) {
        // המשתמש לא קיים, נרשם משתמש חדש
        let user = {
            name: Uname.value,
            pas: Upas.value,
        };

        users.push(user);
        localStorage.setItem("userslocalStorage", JSON.stringify(users));
        alert("ברוכה הבאה");

        // שמירה של שם המשתמש הנוכחי בנפרד בלוקל סטורג'
        localStorage.setItem("currentUser", Uname.value);
        window.open("level.html", "_blank"); // פותח את הדף החדש
    } else {
        // המשתמש קיים
        alert("את כבר כאן");
        window.open("level.html", "_blank"); // פותח את הדף החדש

    }

    // מנקה את השדות
    Uname.value = "";
    Upas.value = "";
});


