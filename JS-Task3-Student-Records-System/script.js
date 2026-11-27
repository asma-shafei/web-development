const students = [
    {
        name: "Asmaa",
        score: 95,
        email: "asmaa@gmail.com"
    },
    {
        name: "Omar",
        score: 82,
        email:"omar@gmail.com"
    },
    {
        name: "Zeinab",
        score: 98,
        email: "zeinab@gmail.com"
    },
    {
        name: "Ammar",
        score: 70,
        email: "ammar@gmail.com"
    },
    {
        name: "Sara",
        score: 75,
        email: "sara@gmail.com"
    }
];

function calculateGrade(score) {
    if (score >= 90 && score <= 100) {
        return "Excellent";
    }
    else if (score >= 80 && score <= 89) {
        return "Very Good";
    }
    else if (score >= 65 && score <= 79) {
        return "Good";
    }
    else if (score >= 0 && score < 65) {
        return "Failed";
    }
}

const tableBody = document.getElementById("students-table");

// First: Find the highest score
let highestScore = students[0].score;

for (const student of students) {
    if (student.score > highestScore) {
        highestScore = student.score;
    }
}

// Second: Display students in the table
for (const student of students) {

    let rowClass = "";

    if (student.score === highestScore) {
        rowClass = "top-scorer";
    }

    tableBody.innerHTML += `
        <tr class="${rowClass}">
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.score}</td>
            <td>${calculateGrade(student.score)}</td>
        </tr>
    `;
}