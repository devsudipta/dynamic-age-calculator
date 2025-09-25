// Get references to all HTML elements
const nameInput = document.getElementById('nameInput');
const birthDateInput = document.getElementById('birthDate');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn'); // NEW
const quoteBox = document.getElementById('quoteBox');
const resultBox = document.getElementById('result');
const rightColumn = document.getElementById('rightColumn');
const quoteText = document.getElementById('quoteText');
const yearsSpan = document.getElementById('years');
const monthsSpan = document.getElementById('months');
const daysSpan = document.getElementById('days');
const dayOfWeekSpan = document.getElementById('dayOfWeek');
const zodiacSignSpan = document.getElementById('zodiacSign');
const nextBirthdaySpan = document.getElementById('nextBirthday');
const nextBirthdayDaySpan = document.getElementById('nextBirthdayDay');
const totalWeeksSpan = document.getElementById('totalWeeks');
const totalDaysSpan = document.getElementById('totalDays');
const totalHoursSpan = document.getElementById('totalHours');
const totalMinutesSpan = document.getElementById('totalMinutes');
const mercuryAgeSpan = document.getElementById('mercuryAge');
const venusAgeSpan = document.getElementById('venusAge');
const marsAgeSpan = document.getElementById('marsAge');
const jupiterAgeSpan = document.getElementById('jupiterAge');
const milestonesList = document.getElementById('milestonesList');

let birthdayInterval;

const quotes = [
    "Hey _NAME_, believe you can and you're halfway there. The past is your lesson, the present your gift, the future your motivation.",
    "The secret of getting ahead is getting started, _NAME_. Don't watch the clock; do what it does. Keep going.",
    "_NAME_, your time is limited, so don't waste it living someone else's life. The future belongs to those who believe in the beauty of their dreams.",
    "It’s never too late to be what you might have been, _NAME_. Every day is a new opportunity.",
    "Push yourself, _NAME_, because no one else is going to do it for you. Your journey is unique and powerful."
];

// --- Event Listeners ---
calculateBtn.addEventListener('click', calculateAll);
resetBtn.addEventListener('click', resetCalculator); // NEW

function calculateAll() {
    const nameValue = nameInput.value;
    const birthDateValue = birthDateInput.value;
    if (!birthDateValue) { alert("Please enter your date of birth."); return; }
    const birthDate = new Date(birthDateValue);
    const today = new Date();
    if (birthDate > today) { alert("Birth date cannot be in the future."); return; }
    if (birthdayInterval) { clearInterval(birthdayInterval); }

    // Reveal and animate the result boxes
    quoteBox.classList.remove('hidden', 'pop-in');
    resultBox.classList.remove('hidden', 'pop-in');
    rightColumn.classList.remove('hidden', 'pop-in');
    
    // Use a tiny timeout to re-trigger the animation
    setTimeout(() => {
        quoteBox.classList.add('pop-in');
        resultBox.classList.add('pop-in');
        rightColumn.classList.add('pop-in');
    }, 10);
    
    // Call all calculation and display functions
    displayQuote(nameValue);
    calculateAndDisplayAge(birthDate, today);
    displayDayOfWeek(birthDate);
    displayZodiacSign(birthDate);
    startNextBirthdayCountdown(birthDate);
    displayTotalTimeLived(birthDate, today);
    displayAgeOnPlanets(birthDate, today);
    displayMilestones(birthDate);
}

// NEW: Function to reset the entire calculator
function resetCalculator() {
    // Clear inputs
    nameInput.value = '';
    birthDateInput.value = '';

    // Hide result sections
    quoteBox.classList.add('hidden');
    resultBox.classList.add('hidden');
    rightColumn.classList.add('hidden');
    
    // Stop the countdown
    if (birthdayInterval) {
        clearInterval(birthdayInterval);
    }

    // Optional: Reset text content to placeholders for a cleaner look
    const allSpans = [yearsSpan, monthsSpan, daysSpan, dayOfWeekSpan, zodiacSignSpan, nextBirthdaySpan, nextBirthdayDaySpan, totalWeeksSpan, totalDaysSpan, totalHoursSpan, totalMinutesSpan, mercuryAgeSpan, venusAgeSpan, marsAgeSpan, jupiterAgeSpan];
    allSpans.forEach(span => span.textContent = '-');
    milestonesList.innerHTML = '<li>-</li>';
    quoteText.textContent = '';
}

function displayQuote(name) {
    const userName = name.trim() === '' ? 'friend' : name;
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    quoteText.textContent = randomQuote.replace('_NAME_', userName);
}

function calculateAndDisplayAge(birthDate, today) {
    let currentYear = today.getFullYear(), currentMonth = today.getMonth() + 1, currentDay = today.getDate();
    let birthYear = birthDate.getFullYear(), birthMonth = birthDate.getMonth() + 1, birthDay = birthDate.getDate();
    let ageYears = currentYear - birthYear;
    let ageMonths, ageDays;
    if (currentMonth >= birthMonth) { ageMonths = currentMonth - birthMonth; } else { ageYears--; ageMonths = 12 + currentMonth - birthMonth; }
    if (currentDay >= birthDay) { ageDays = currentDay - birthDay; } else { ageMonths--; let daysInLastMonth = new Date(currentYear, currentMonth - 1, 0).getDate(); ageDays = daysInLastMonth + currentDay - birthDay; }
    if (ageMonths < 0) { ageMonths = 11; ageYears--; }
    yearsSpan.textContent = ageYears;
    monthsSpan.textContent = ageMonths;
    daysSpan.textContent = ageDays;
}

function displayDayOfWeek(birthDate) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    dayOfWeekSpan.textContent = days[birthDate.getDay()];
}

function displayZodiacSign(birthDate) {
    const month = birthDate.getMonth() + 1, day = birthDate.getDate();
    let sign = '';
    if ((month === 1 && day >= 20)||(month === 2 && day <= 18)) sign = 'Aquarius ♒';
    else if ((month === 2 && day >= 19)||(month === 3 && day <= 20)) sign = 'Pisces ♓';
    else if ((month === 3 && day >= 21)||(month === 4 && day <= 19)) sign = 'Aries ♈';
    else if ((month === 4 && day >= 20)||(month === 5 && day <= 20)) sign = 'Taurus ♉';
    else if ((month === 5 && day >= 21)||(month === 6 && day <= 20)) sign = 'Gemini ♊';
    else if ((month === 6 && day >= 21)||(month === 7 && day <= 22)) sign = 'Cancer ♋';
    else if ((month === 7 && day >= 23)||(month === 8 && day <= 22)) sign = 'Leo ♌';
    else if ((month === 8 && day >= 23)||(month === 9 && day <= 22)) sign = 'Virgo ♍';
    else if ((month === 9 && day >= 23)||(month === 10 && day <= 22)) sign = 'Libra ♎';
    else if ((month === 10 && day >= 23)||(month === 11 && day <= 21)) sign = 'Scorpio ♏';
    else if ((month === 11 && day >= 22)||(month === 12 && day <= 21)) sign = 'Sagittarius ♐';
    else if ((month === 12 && day >= 22)||(month === 1 && day <= 19)) sign = 'Capricorn ♑';
    zodiacSignSpan.textContent = sign;
}

function startNextBirthdayCountdown(birthDate) {
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const updateCountdown = () => {
        const today = new Date();
        let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
        if (today > nextBirthday) { nextBirthday.setFullYear(today.getFullYear() + 1); }
        const dayName = daysOfWeek[nextBirthday.getDay()];
        nextBirthdayDaySpan.textContent = `(Next year on a ${dayName})`;
        const timeDifference = nextBirthday - today;
        const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
        nextBirthdaySpan.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    };
    updateCountdown();
    birthdayInterval = setInterval(updateCountdown, 1000);
}

function displayTotalTimeLived(birthDate, today) {
    const diff = today.getTime() - birthDate.getTime();
    totalWeeksSpan.textContent = Math.floor(diff / (1000 * 60 * 60 * 24 * 7)).toLocaleString();
    totalDaysSpan.textContent = Math.floor(diff / (1000 * 60 * 60 * 24)).toLocaleString();
    totalHoursSpan.textContent = Math.floor(diff / (1000 * 60 * 60)).toLocaleString();
    totalMinutesSpan.textContent = Math.floor(diff / (1000 * 60)).toLocaleString();
}

function displayAgeOnPlanets(birthDate, today) {
    const ageInEarthDays = (today - birthDate) / (1000 * 60 * 60 * 24);
    const earthYearInDays = 365.25;
    const orbitalPeriods = { mercury: 0.2408467, venus: 0.61519726, mars: 1.8808158, jupiter: 11.862615 };
    mercuryAgeSpan.textContent = (ageInEarthDays / (earthYearInDays * orbitalPeriods.mercury)).toFixed(2);
    venusAgeSpan.textContent = (ageInEarthDays / (earthYearInDays * orbitalPeriods.venus)).toFixed(2);
    marsAgeSpan.textContent = (ageInEarthDays / (earthYearInDays * orbitalPeriods.mars)).toFixed(2);
    jupiterAgeSpan.textContent = (ageInEarthDays / (earthYearInDays * orbitalPeriods.jupiter)).toFixed(2);
}

function displayMilestones(birthDate) {
    milestonesList.innerHTML = '';
    const today = new Date();
    const ageInDays = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));
    const dayMilestones = [10000, 15000, 20000, 25000, 30000, 35000, 40000];
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    let milestonesFound = 0;
    dayMilestones.forEach(milestone => {
        if (ageInDays < milestone && milestonesFound < 3) {
            const milestoneDate = new Date(birthDate.getTime());
            milestoneDate.setDate(birthDate.getDate() + milestone);
            const li = document.createElement('li');
            li.textContent = `${milestone.toLocaleString()} days old on ${milestoneDate.toLocaleDateString('en-US', options)}`;
            milestonesList.appendChild(li);
            milestonesFound++;
        }
    });
    if (milestonesList.innerHTML === '') {
        milestonesList.innerHTML = '<li>No upcoming milestones to show!</li>';
    }
}