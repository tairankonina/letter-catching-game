const gameArea = document.getElementById('game-area');
gameArea.style.background = "white";
const counter = document.getElementById('counter');
const missedCounter = document.getElementById('missed-counter');
const timeRemainingDisplay = document.getElementById('time-remaining');
const endMessage = document.getElementById('end-message');

let score = 0;
let missedLetters = 0;
let gamePaused = false;
let letterInterval;

//פונקציה שמגרילה אות
function generateRandomHebrewLetter() {
    const letters = 'אבגדהוזחטיכלמנסעפצקרשת';
    return letters[Math.floor(Math.random() * letters.length)];
}
//פונקציה שיוצרת אות
function createLetter() {
    if (gamePaused) return;

    const letter = document.createElement('div');
    letter.classList.add('letter');
    letter.textContent = generateRandomHebrewLetter();
    letter.style.left = `${Math.random() * (gameArea.clientWidth - 40)}px`;//מגרילה מיקום משמאל לימין שמשם האות תפול
    letter.style.top = `0px`;//מיקום התחלתי מלמעלה
    //אירוע לחיצה לאות שסופר כמה אותיות נתפסו
    letter.addEventListener('click', () => {
        score++;
        counter.textContent = `Caught: ${score}`;
        gameArea.removeChild(letter);
    });

    gameArea.appendChild(letter);
    //פונקציה שמורידה את האות למטה 90
    let intervalId = setInterval(() => {
        if (gamePaused) {
            clearInterval(intervalId);
            return; // 
        }
        const topPos = parseInt(letter.style.top);
        letter.style.top = `${topPos + 5}px`;
        //בודק שהאות לא חרגה מגבול המשחק
        if (topPos > gameArea.clientHeight) {
            clearInterval(intervalId);//מוחק את הפונקציה שמורידה את האות
            gameArea.removeChild(letter);
            missedLetters++;
            updateMissedCounter();
        }
    }, 50);
}
//פונקציה שמעדכנת בתצוגה את האותיות שלא נתפסו
function updateMissedCounter() {
    missedCounter.textContent = `Missed: ${missedLetters}`;
}
//פונקציה שמוחקת את כל האותיות
function clearLetters() {
    const letters = document.querySelectorAll('.letter');
    letters.forEach(letter => {
        gameArea.removeChild(letter);
    });
}
//בעת לחיצה על עצור או המשך מעדכן את המצב 
function togglePause() {
    gamePaused = !gamePaused;
    const button = document.getElementById('pause-button');
    button.textContent = gamePaused ? 'המשך' : 'עצור'; // Update button text
    if (gamePaused) {//אם המשחק עצור 
        clearLetters(); // מוחק את כל האותיות מהתצוגה
        clearInterval(letterInterval); // מוחק את הפונקציה שמורידה את האות למטה
    } else { //אם המשחק בהמשך
        letterInterval = setInterval(createLetter, x); // ממשיך ליצור אותיות כל X שניות
    }
}

let l = parseInt(localStorage.getItem("level")); //שליפה של הרמה שנבחר מהלוקל סטורג
let x = 0;
//  מעדכן את המשחק בהתאם לרמה שנבחרה ככל שהרמה גבוהה יותר הפונקציה מתבצעת כל מספר שניות נמוך יותר
switch (l) {
    case 1:
        x = 3000;
        break;
    case 2:
        x = 2000;
        break;
    case 3:
        x = 1000;
        break;
}

letterInterval = setInterval(createLetter, x); // קריאה לפונקציה שיוצרת אותיות
// הוספת ארוע לחיצה לכפתור בעת לחיצה קורא לפונקציה שמעדכנת את מצב המשחק
document.getElementById('pause-button').addEventListener('click', togglePause);


// טיימר
let timeRemaining = 60; // 60 שניות
const countdownInterval = setInterval(() => {
    if (gamePaused) return; // בדיקה שהמשחק לא במצב עצור
    timeRemaining--;
    timeRemainingDisplay.textContent = `Time Remaining: ${timeRemaining}`; //עידכון הזמן שנותר בתצוגה

    if (timeRemaining <= 0) {// אם הזמן נגמר
        clearInterval(countdownInterval); // מוחק את הפונקציה שמעדכנת את הטיימר
        clearInterval(letterInterval); // מוחק את הפונקציה שמורידה את האות למטה
        gamePaused = true; // מצב המשחק נהיה עצור
        clearLetters(); // קורא לפונקציה שמוחקת את כל האותיות מהמסך
        endMessage.style.display = 'block'; // מציג את ההודעה על סייום המשחק
        endMessage.textContent = `המשחק נגמר! תפסת: ${score}, שגיאות: ${missedLetters}`; // מציג תוצאות
        document.getElementById('pause-button').style.display = 'none'; // מסתיר את כפתור העצור/המשך
    }
}, 1000); // הפונקציה מתבצעת כל 1000 שניות
