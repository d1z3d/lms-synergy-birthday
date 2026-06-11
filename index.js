//Требуется для запуска через node.js
const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

//Требуется для последующей конвертации даты в * как на табло.
const DIGITS = {
  0: [" *** ", "*   *", "*   *", "*   *", " *** "],
  1: ["  *  ", " **  ", "  *  ", "  *  ", " *** "],
  2: [" *** ", "*   *", "   * ", "  *  ", "*****"],
  3: [" *** ", "*   *", "  ** ", "*   *", " *** "],
  4: ["*   *", "*   *", "*****", "    *", "    *"],
  5: ["*****", "*    ", "**** ", "    *", "**** "],
  6: [" *** ", "*    ", "**** ", "*   *", " *** "],
  7: ["*****", "    *", "   * ", "  *  ", " *   "],
  8: [" *** ", "*   *", " *** ", "*   *", " *** "],
  9: [" *** ", "*   *", " ****", "    *", " *** "],
  " ": ["     ", "     ", "     ", "     ", "     "],
};

//Проверка явялется ли год високосным
function isLeapYear(year) {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

//Проверка валидности даты
function isValidDate(day, month, year) {
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

//Получение дня недели по введенной дате
function getWeekday(day, month, year) {
  const weekdays = [
    "воскресенье",
    "понедельник",
    "вторник",
    "среда",
    "четверг",
    "пятница",
    "суббота",
  ];
  const date = new Date(year, month - 1, day);

  return weekdays[date.getDay()];
}

//Получение возраста по введенной дате
function getAge(day, month, year, today = new Date()) {
  let age = today.getFullYear() - year;
  const hasBirthdayPassed =
    today.getMonth() + 1 > month ||
    (today.getMonth() + 1 === month && today.getDate() >= day);

  if (!hasBirthdayPassed) {
    age -= 1;
  }

  return age;
}

//Форматрирование даты -> 08.06.2026, 11.06.2026
function formatDate(day, month, year) {
  return [
    String(day).padStart(2, "0"),
    String(month).padStart(2, "0"),
    String(year).padStart(4, "0"),
  ].join(" ");
}

//Вывод даты в виде звездочек как на табло
function printDateAsStars(dateString) {
  for (let row = 0; row < 5; row += 1) {
    let line = "";

    for (const symbol of dateString) {
      line += `${DIGITS[symbol][row]}  `;
    }

    console.log(line);
  }
}

//Функция ассинхронная, т.к. readline возвращает Promise
async function askNumber(rl, question) {
  const answer = await rl.question(question);
  const number = Number(answer);

  if (!Number.isInteger(number)) {
    throw new Error("Нужно ввести целое число.");
  }

  return number;
}

//Главная точка входа в программу. Функция ассинхронная, т.к. readline возвращает Promise
async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    const day = await askNumber(rl, "Введите день рождения: ");
    const month = await askNumber(rl, "Введите месяц рождения: ");
    const year = await askNumber(rl, "Введите год рождения: ");

    runProgram(day, month, year);
  } catch (error) {
    console.log(error.message);
  } finally {
    rl.close();
  }
}

function runProgram(day, month, year) {
  if (![day, month, year].every(Number.isInteger)) {
    console.log("Нужно ввести целые числа.");
    return;
  }

  if (!isValidDate(day, month, year)) {
    console.log("Такой даты не существует.");
    return;
  }

  const formattedDate = formatDate(day, month, year);

  console.log(`Дата рождения: ${formattedDate}`);
  console.log(`День недели: ${getWeekday(day, month, year)}`);
  console.log(`Год ${isLeapYear(year) ? "високосный" : "не високосный"}`);
  console.log(`Возраст: ${getAge(day, month, year)}`);
  console.log("Дата рождения на электронном табло:");
  printDateAsStars(formattedDate);
}

main();
