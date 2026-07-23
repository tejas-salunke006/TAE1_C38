const form = document.getElementById("goalForm");
const resultBox = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");

function getLearningStatus(hours) {
  if (hours >= 15) {
    return "Excellent Progress";
  }

  if (hours >= 8) {
    return "Good Progress";
  }

  return "More Practice Needed";
}

function validatePersonalizedRule(lastDigit, hours) {
  if (lastDigit <= 4 && hours < 5) {
    return "Based on your roll number, you must study at least 5 hours per week.";
  }

  if (lastDigit >= 5 && hours < 7) {
    return "Based on your roll number, you must study at least 7 hours per week.";
  }

  return "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  errorMessage.textContent = "";
  resultBox.style.display = "none";

  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();
  const hours = Number(document.getElementById("hours").value);
  const technology = document.getElementById("technology").value.trim();

  const goals = [
    document.getElementById("goal1").value.trim(),
    document.getElementById("goal2").value.trim(),
    document.getElementById("goal3").value.trim(),
  ];

  if (!name || !roll || !hours || !technology || goals.some((goal) => !goal)) {
    errorMessage.textContent = "Please fill in all fields.";
    return;
  }

  if (hours < 1 || hours > 168) {
    errorMessage.textContent = "Study hours must be between 1 and 168.";
    return;
  }

  const lastCharacter = roll.charAt(roll.length - 1);

  if (!/[0-9]/.test(lastCharacter)) {
    errorMessage.textContent = "Roll number must end with a digit.";
    return;
  }

  const lastDigit = Number(lastCharacter);
  const validationMessage = validatePersonalizedRule(lastDigit, hours);
  if (validationMessage) {
    errorMessage.textContent = validationMessage;
    return;
  }

  const status = getLearningStatus(hours);

  const goalItems = goals.map((goal) => <li>${goal}</li>).join("");

  resultBox.innerHTML = ` 
            <h2>Learning Progress Report</h2> 
 
            <p><strong>Name:</strong> ${name}</p> 
            <p><strong>Roll Number:</strong> ${roll}</p> 
            <p><strong>Weekly Study Hours:</strong> ${hours}</p> 
            <p><strong>Target Technology:</strong> ${technology}</p> 
            <p><strong>Learning Status:</strong> ${status}</p> 
 
            <h3>Your Learning Goals</h3> 
            <ul>${goalItems}</ul> 
        `;
  resultBox.style.display = "block";
});