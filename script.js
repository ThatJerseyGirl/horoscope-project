let zodiacSelect = document.querySelector("#zodiacSelect");
let submitBtn = document.querySelector("#submitBtn");
let result = document.querySelector("#result");

let signIcon = document.querySelector("#signIcon");
let signName = document.querySelector("#signName");
let dateRange = document.querySelector("#dateRange");
let horoscopeText = document.querySelector("#horoscopeText");
let luckyNumbers = document.querySelector("#luckyNumbers");

let horoscopeData = {
  Aries: {
    icon: "♈",
    dateRange: "March 21 - April 19",
    horoscope: "Today is a good day to take action and trust yourself.",
    luckyNumbers: [3, 9, 21]
  },
  Taurus: {
    icon: "♉",
    dateRange: "April 20 - May 20",
    horoscope: "Stay patient and focused. Your hard work is starting to pay off.",
    luckyNumbers: [2, 6, 14]
  },
  Gemini: {
    icon: "♊",
    dateRange: "May 21 - June 20",
    horoscope: "Communication is your strength today. Share your ideas clearly.",
    luckyNumbers: [5, 11, 23]
  },
  Cancer: {
    icon: "♋",
    dateRange: "June 21 - July 22",
    horoscope: "Listen to your emotions and take time to care for yourself.",
    luckyNumbers: [4, 8, 16]
  },
  Leo: {
    icon: "♌",
    dateRange: "July 23 - August 22",
    horoscope: "Your confidence can inspire others today. Let yourself shine.",
    luckyNumbers: [1, 10, 19]
  },
  Virgo: {
    icon: "♍",
    dateRange: "August 23 - September 22",
    horoscope: "Focus on the details, but do not be too hard on yourself.",
    luckyNumbers: [7, 12, 24]
  },
  Libra: {
    icon: "♎",
    dateRange: "September 23 - October 22",
    horoscope: "Balance is important today. Make choices that bring you peace.",
    luckyNumbers: [6, 15, 27]
  },
  Scorpio: {
    icon: "♏",
    dateRange: "October 23 - November 21",
    horoscope: "Trust your instincts. You may notice something others miss.",
    luckyNumbers: [8, 13, 29]
  },
  Sagittarius: {
    icon: "♐",
    dateRange: "November 22 - December 21",
    horoscope: "Adventure and learning are calling you. Stay open to something new.",
    luckyNumbers: [3, 17, 30]
  },
  Capricorn: {
    icon: "♑",
    dateRange: "December 22 - January 19",
    horoscope: "Keep working toward your goals. Small steps still count.",
    luckyNumbers: [10, 18, 28]
  },
  Aquarius: {
    icon: "♒",
    dateRange: "January 20 - February 18",
    horoscope: "Your unique ideas matter. Do not be afraid to think differently.",
    luckyNumbers: [4, 11, 22]
  },
  Pisces: {
    icon: "♓",
    dateRange: "February 19 - March 20",
    horoscope: "Your creativity is strong today. Let your imagination guide you.",
    luckyNumbers: [7, 16, 25]
  }
};

function displayHoroscope() {
  let selectedSign = zodiacSelect.value;

  if (selectedSign === "") {
    result.classList.remove("hidden");
    signIcon.textContent = "";
    signName.textContent = "Please select a zodiac sign.";
    dateRange.textContent = "";
    horoscopeText.textContent = "";
    luckyNumbers.textContent = "";
    return;
  }

  let sign = horoscopeData[selectedSign];

  result.classList.remove("hidden");

  signIcon.removeAttribute("src");
  signIcon.alt = selectedSign + " zodiac symbol";
  signIcon.outerHTML = `<div id="signIcon">${sign.icon}</div>`;

  signName = document.querySelector("#signName");
  dateRange = document.querySelector("#dateRange");
  horoscopeText = document.querySelector("#horoscopeText");
  luckyNumbers = document.querySelector("#luckyNumbers");

  signName.textContent = selectedSign;
  dateRange.textContent = sign.dateRange;
  horoscopeText.textContent = sign.horoscope;
  luckyNumbers.textContent = "Lucky Numbers: " + sign.luckyNumbers.join(", ");
}

submitBtn.addEventListener("click", displayHoroscope);