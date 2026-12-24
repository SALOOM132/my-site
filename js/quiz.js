const answers = {
    q1: "b", q2: "c", q3: "b", q4: "d", q5: "a", q6: "c", q7: "c", q8: "c", q9: "b", q10: "b", q11: "a", q12: "d"
};

const form = document.getElementById("quiz-form");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let score = 0;
    let total = 0;
    let details = "";

    for (const name in answers) {
        total++;

        const fieldset = document.querySelector('input[name="' + name + '"]').closest("fieldset");
        const question = fieldset.querySelector("legend").textContent;
        const chosen = document.querySelector('input[name="' + name + '"]:checked');
        const correctInput = document.querySelector('input[name="' + name + '"][value="' + answers[name] + '"]');
        const correctText = correctInput.parentElement.textContent.trim();

        if (chosen && chosen.value === answers[name]) {
            score++;
            details += '<li class="correct">' + question + "<br><strong>" + correctText + "</strong></li>";
        } else {
            const yours = chosen ? chosen.parentElement.textContent.trim() : "no answer";
            details += '<li class="wrong">' + question + "<br>Your answer: " + yours + ".<br>Correct answer: <strong>" + correctText + "</strong></li>";
        }
    }

    let message;
    if (score >= 10) {
        message = "You know me very well!";
    } else if (score >= 6) {
        message = "Not bad, but there is more to learn about me.";
    } else {
        message = "We should probably talk more.";
    }

    result.innerHTML =
        "<h3>Your score: " + score + " / " + total + "</h3>" +
        "<p>" + message + "</p>" +
        "<ol>" + details + "</ol>";

    result.scrollIntoView();
});

document.getElementById("reset-button").addEventListener("click", function () {
    result.innerHTML = "";
});