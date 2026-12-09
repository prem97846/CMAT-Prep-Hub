let score = 0;

let question1Answered = false;
let question2Answered = false;
let question3Answered = false;
let question4Answered = false;
let question5Answered = false;

const scoreDisplay = document.getElementById("score");

const checkButton = document.getElementById("check-answer1");

checkButton.addEventListener("click", function () {

    const selectedAnswer = document.querySelector(
        'input[name="answer1"]:checked'
    );

    const feedback = document.getElementById("answer-feedback1");

    if (selectedAnswer === null) {
        feedback.textContent = "Please select an answer first.";
        return;
    }
if (selectedAnswer.value === "50") {

    if (question1Answered === false) {
        score++;
        question1Answered = true;
        scoreDisplay.textContent = score + " / 5";
    }

    feedback.textContent =
        "Correct! 20% of 250 = (20 / 100) × 250 = 50.";

} else {

    feedback.textContent =
        "Not quite! The correct answer is 50.";

}
});

const checkButton2 = document.getElementById("check-answer2");

checkButton2.addEventListener("click", function () {

    const selectedAnswer2 = document.querySelector(
        'input[name="answer2"]:checked'
    );

    const feedback2 = document.getElementById("answer-feedback2");

    if (selectedAnswer2 === null) {
        feedback2.textContent = "Please select an answer first.";
        return;
    }

   if (selectedAnswer2.value === "30") {

    if (question2Answered === false) {
        score++;
        question2Answered = true;
        scoreDisplay.textContent = score + " / 5";
    }

    feedback2.textContent =
        "Correct! 15% of 200 = (15 / 100) × 200 = 30.";

} else {

    feedback2.textContent =
        "Not quite! The correct answer is 30.";

}
});

const checkButton3 = document.getElementById("check-answer3");

checkButton3.addEventListener("click", function () {

    const selectedAnswer3 = document.querySelector(
        'input[name="answer3"]:checked'
    );

    const feedback3 = document.getElementById("answer-feedback3");

    if (selectedAnswer3 === null) {
        feedback3.textContent = "Please select an answer first.";
        return;
    }

   if (selectedAnswer3.value === "100") {

    if (question3Answered === false) {
        score++;
        question3Answered = true;
        scoreDisplay.textContent = score + " / 5";
    }

    feedback3.textContent =
        "Correct! 25% of 400 = (25 / 100) × 400 = 100.";

} else {

    feedback3.textContent =
        "Not quite! The correct answer is 100.";

}
});

const checkButton4 = document.getElementById("check-answer4");

checkButton4.addEventListener("click", function () {

    const selectedAnswer4 = document.querySelector(
        'input[name="answer4"]:checked'
    );

    const feedback4 = document.getElementById("answer-feedback4");

    if (selectedAnswer4 === null) {
        feedback4.textContent = "Please select an answer first.";
        return;
    }

   if (selectedAnswer4.value === "18") {

    if (question4Answered === false) {
        score++;
        question4Answered = true;
        scoreDisplay.textContent = score + " / 5";
    }

    feedback4.textContent =
        "Correct! Boys = (3 / (3 + 2)) x 30 = 18.";

} else {

    feedback4.textContent =
        "Not quite! The correct answer is 18.";

}
});

const checkButton5 = document.getElementById("check-answer5");

checkButton5.addEventListener("click", function () {
    const selectedAnswer5 = document.querySelector(
        'input[name="answer5"]:checked'
    );

    const feedback5 = document.getElementById("answer-feedback5");

    if (selectedAnswer5 === null) {
        feedback5.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer5.value === "30") {
        if (question5Answered === false) {
            score++;
            question5Answered = true;
            scoreDisplay.textContent = score + " / 5";
        }

        feedback5.textContent =
            "Correct! Average = (10 + 20 + 30 + 40 + 50) / 5 = 30.";
    } else {
        feedback5.textContent =
            "Not quite! Remember: Average = Sum of observations / Number of observations.";
    }
});

const resetButton = document.getElementById("reset-practice");

resetButton.addEventListener("click", function () {

    score = 0;

    question1Answered = false;
    question2Answered = false;
    question3Answered = false;
    question4Answered = false;
    question5Answered = false;

    scoreDisplay.textContent = score + " / 5";

    document.querySelectorAll(
        'input[name="answer1"], input[name="answer2"], input[name="answer3"], input[name="answer4"], input[name="answer5"]'
    ).forEach(function (radio) {
        radio.checked = false;
    });

    document.getElementById("answer-feedback1").textContent = "";
    document.getElementById("answer-feedback2").textContent = "";
    document.getElementById("answer-feedback3").textContent = "";
    document.getElementById("answer-feedback4").textContent = "";
    document.getElementById("answer-feedback5").textContent = "";

});


let lrScore = 0;
let lrQuestion1Answered = false;

const lrScoreDisplay = document.getElementById("lr-score");

const lrCheckButton1 = document.getElementById("lr-check-answer1");

lrCheckButton1.addEventListener("click", function () {

    const selectedAnswer1 = document.querySelector(
        'input[name="lr-answer1"]:checked'
    );

    const feedback1 = document.getElementById("lr-answer-feedback1");

    if (selectedAnswer1 === null) {
        feedback1.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer1.value === "42") {

        if (lrQuestion1Answered === false) {
            lrScore++;
            lrQuestion1Answered = true;
            lrScoreDisplay.textContent = lrScore + " / 5";
        }

        feedback1.textContent =
            "Correct! The differences are 4, 6, 8, 10 and 12.";
    } else {
        feedback1.textContent =
            "Not quite! Look at the differences between consecutive numbers.";
    }

});

let lrQuestion2Answered = false;

const lrCheckButton2 = document.getElementById("lr-check-answer2");

lrCheckButton2.addEventListener("click", function () {

    const selectedAnswer2 = document.querySelector(
        'input[name="lr-answer2"]:checked'
    );

    const feedback2 = document.getElementById("lr-answer-feedback2");

    if (selectedAnswer2 === null) {
        feedback2.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer2.value === "EPH") {

        if (lrQuestion2Answered === false) {
            lrScore++;
            lrQuestion2Answered = true;
            lrScoreDisplay.textContent = lrScore + " / 5";
        }

        feedback2.textContent =
            "Correct! Each letter moves one position forward: D → E, O → P, G → H.";
    } else {
        feedback2.textContent =
            "Not quite! Check how each letter in CAT changes to DBU.";
    }

});

let lrQuestion3Answered = false;

const lrCheckButton3 = document.getElementById("lr-check-answer3");

lrCheckButton3.addEventListener("click", function () {

    const selectedAnswer3 = document.querySelector(
        'input[name="lr-answer3"]:checked'
    );

    const feedback3 = document.getElementById("lr-answer-feedback3");

    if (selectedAnswer3 === null) {
        feedback3.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer3.value === "Father") {

        if (lrQuestion3Answered === false) {
            lrScore++;
            lrQuestion3Answered = true;
            lrScoreDisplay.textContent = lrScore + " / 5";
        }

        feedback3.textContent =
            "Correct! B and C are siblings. So A is also C's father.";
    } else {
        feedback3.textContent =
            "Not quite! If B and C are siblings, what is A to both of them?";
    }

});


let lrQuestion4Answered = false;

const lrCheckButton4 = document.getElementById("lr-check-answer4");

lrCheckButton4.addEventListener("click", function () {

    const selectedAnswer4 = document.querySelector(
        'input[name="lr-answer4"]:checked'
    );

    const feedback4 = document.getElementById("lr-answer-feedback4");

    if (selectedAnswer4 === null) {
        feedback4.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer4.value === "North-East") {

        if (lrQuestion4Answered === false) {
            lrScore++;
            lrQuestion4Answered = true;
            lrScoreDisplay.textContent = lrScore + " / 5";
        }

        feedback4.textContent =
            "Correct! North followed by East places Rahul to the North-East.";
    } else {
        feedback4.textContent =
            "Not quite! Remember that turning right while facing North means East.";
    }

});


let lrQuestion5Answered = false;

const lrCheckButton5 = document.getElementById("lr-check-answer5");

lrCheckButton5.addEventListener("click", function () {

    const selectedAnswer5 = document.querySelector(
        'input[name="lr-answer5"]:checked'
    );

    const feedback5 = document.getElementById("lr-answer-feedback5");

    if (selectedAnswer5 === null) {
        feedback5.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer5.value === "B") {

        if (lrQuestion5Answered === false) {
            lrScore++;
            lrQuestion5Answered = true;
            lrScoreDisplay.textContent = lrScore + " / 5";
        }

        feedback5.textContent =
            "Correct! The arrangement is A - B - C, so B is in the middle.";
    } else {
        feedback5.textContent =
            "Not quite! Arrange A, B and C according to the given clues.";
    }

});

const lrResetButton = document.getElementById("lr-reset-practice");

lrResetButton.addEventListener("click", function () {
    lrScore = 0;
    lrScoreDisplay.textContent = "0 / 5";

    lrQuestion1Answered = false;
    lrQuestion2Answered = false;
    lrQuestion3Answered = false;
    lrQuestion4Answered = false;
    lrQuestion5Answered = false;

    for (let i = 1; i <= 5; i++) {

        const selectedAnswer = document.querySelector(
            'input[name="lr-answer' + i + '"]:checked'
        );

        if (selectedAnswer !== null) {
            selectedAnswer.checked = false;
        }

        document.getElementById(
            "lr-answer-feedback" + i
        ).textContent = "";
    }
});


let languageScore = 0;
let languageQuestion1Answered = false;

const languageScoreDisplay = document.getElementById("language-score");

const languageCheckButton1 = document.getElementById("language-check-answer1");

languageCheckButton1.addEventListener("click", function () {

    const selectedAnswer1 = document.querySelector(
        'input[name="language-answer1"]:checked'
    );

    const feedback1 = document.getElementById("language-answer-feedback1");

    if (selectedAnswer1 === null) {
        feedback1.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer1.value === "Improved vocabulary") {

        if (languageQuestion1Answered === false) {
            languageScore++;
            languageQuestion1Answered = true;
            languageScoreDisplay.textContent = languageScore + " / 5";
        }

        feedback1.textContent =
            "Correct! The passage states that regular reading improves vocabulary.";

    } else {
        feedback1.textContent =
            "Not quite! Look for a benefit that is directly mentioned in the passage.";
    }

});


let languageQuestion2Answered = false;

const languageCheckButton2 = document.getElementById("language-check-answer2");

languageCheckButton2.addEventListener("click", function () {

    const selectedAnswer2 = document.querySelector(
        'input[name="language-answer2"]:checked'
    );

    const feedback2 = document.getElementById("language-answer-feedback2");

    if (selectedAnswer2 === null) {
        feedback2.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer2.value === "Plentiful") {

        if (languageQuestion2Answered === false) {
            languageScore++;
            languageQuestion2Answered = true;
            languageScoreDisplay.textContent = languageScore + " / 5";
        }

        feedback2.textContent =
            "Correct! Abundant means plentiful or available in large quantities.";

    } else {
        feedback2.textContent =
            "Not quite! Think of a word that means a large amount.";
    }

});


let languageQuestion3Answered = false;

const languageCheckButton3 = document.getElementById("language-check-answer3");

languageCheckButton3.addEventListener("click", function () {

    const selectedAnswer3 = document.querySelector(
        'input[name="language-answer3"]:checked'
    );

    const feedback3 = document.getElementById("language-answer-feedback3");

    if (selectedAnswer3 === null) {
        feedback3.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer3.value === "Contract") {

        if (languageQuestion3Answered === false) {
            languageScore++;
            languageQuestion3Answered = true;
            languageScoreDisplay.textContent = languageScore + " / 5";
        }

        feedback3.textContent =
            "Correct! Contract means to become smaller, the opposite of expand.";

    } else {
        feedback3.textContent =
            "Not quite! Think of a word that means to become smaller.";
    }

});


let languageQuestion4Answered = false;

const languageCheckButton4 = document.getElementById("language-check-answer4");

languageCheckButton4.addEventListener("click", function () {

    const selectedAnswer4 = document.querySelector(
        'input[name="language-answer4"]:checked'
    );

    const feedback4 = document.getElementById("language-answer-feedback4");

    if (selectedAnswer4 === null) {
        feedback4.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer4.value === "She goes to college every day.") {

        if (languageQuestion4Answered === false) {
            languageScore++;
            languageQuestion4Answered = true;
            languageScoreDisplay.textContent = languageScore + " / 5";
        }

        feedback4.textContent =
            "Correct! We use 'goes' with the third-person singular subject 'She'.";

    } else {
        feedback4.textContent =
            "Not quite! Remember the simple present tense rule for 'She'.";
    }

});


let languageQuestion5Answered = false;

const languageCheckButton5 = document.getElementById("language-check-answer5");

languageCheckButton5.addEventListener("click", function () {

    const selectedAnswer5 = document.querySelector(
        'input[name="language-answer5"]:checked'
    );

    const feedback5 = document.getElementById("language-answer-feedback5");

    if (selectedAnswer5 === null) {
        feedback5.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer5.value === "Very rarely") {

        if (languageQuestion5Answered === false) {
            languageScore++;
            languageQuestion5Answered = true;
            languageScoreDisplay.textContent = languageScore + " / 5";
        }

        feedback5.textContent =
            "Correct! Once in a blue moon means something happens very rarely.";

    } else {
        feedback5.textContent =
            "Not quite! Think of something that happens very infrequently.";
    }

});

const languageResetButton = document.getElementById("language-reset-practice");

languageResetButton.addEventListener("click", function () {

    languageScore = 0;
    languageScoreDisplay.textContent = "0 / 5";

    languageQuestion1Answered = false;
    languageQuestion2Answered = false;
    languageQuestion3Answered = false;
    languageQuestion4Answered = false;
    languageQuestion5Answered = false;

    for (let i = 1; i <= 5; i++) {

        const selectedAnswer = document.querySelector(
            'input[name="language-answer' + i + '"]:checked'
        );

        if (selectedAnswer !== null) {
            selectedAnswer.checked = false;
        }

        document.getElementById(
            "language-answer-feedback" + i
        ).textContent = "";

    }

});

// General Awareness Practice

let gaScore = 0;

let gaQuestion1Answered = false;
let gaQuestion2Answered = false;
let gaQuestion3Answered = false;
let gaQuestion4Answered = false;
let gaQuestion5Answered = false;

const gaScoreDisplay = document.getElementById("ga-score");


// Question 1: Indian Polity

const gaCheckButton1 = document.getElementById("ga-check-answer1");

gaCheckButton1.addEventListener("click", function () {

    const selectedAnswer1 = document.querySelector(
        'input[name="ga-answer1"]:checked'
    );

    const feedback1 = document.getElementById("ga-answer-feedback1");

    if (selectedAnswer1 === null) {
        feedback1.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer1.value === "26 November 1949") {

        if (gaQuestion1Answered === false) {
            gaScore++;
            gaQuestion1Answered = true;
            gaScoreDisplay.textContent = gaScore + " / 5";
        }

        feedback1.textContent =
            "Correct! The Constitution of India was adopted on 26 November 1949.";

    } else {
        feedback1.textContent =
            "Not quite! Remember the date on which the Constituent Assembly adopted the Constitution.";
    }

});


// Question 2: Indian Geography

const gaCheckButton2 = document.getElementById("ga-check-answer2");

gaCheckButton2.addEventListener("click", function () {

    const selectedAnswer2 = document.querySelector(
        'input[name="ga-answer2"]:checked'
    );

    const feedback2 = document.getElementById("ga-answer-feedback2");

    if (selectedAnswer2 === null) {
        feedback2.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer2.value === "Rajasthan") {

        if (gaQuestion2Answered === false) {
            gaScore++;
            gaQuestion2Answered = true;
            gaScoreDisplay.textContent = gaScore + " / 5";
        }

        feedback2.textContent =
            "Correct! Rajasthan is the largest Indian state by area.";

    } else {
        feedback2.textContent =
            "Not quite! Think of the largest state in northwestern India.";
    }

});


// Question 3: Science

const gaCheckButton3 = document.getElementById("ga-check-answer3");

gaCheckButton3.addEventListener("click", function () {

    const selectedAnswer3 = document.querySelector(
        'input[name="ga-answer3"]:checked'
    );

    const feedback3 = document.getElementById("ga-answer-feedback3");

    if (selectedAnswer3 === null) {
        feedback3.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer3.value === "Carbon Dioxide") {

        if (gaQuestion3Answered === false) {
            gaScore++;
            gaQuestion3Answered = true;
            gaScoreDisplay.textContent = gaScore + " / 5";
        }

        feedback3.textContent =
            "Correct! Plants absorb carbon dioxide during photosynthesis.";

    } else {
        feedback3.textContent =
            "Not quite! Think about the gas plants use to make food.";
    }

});


// Question 4: Indian History

const gaCheckButton4 = document.getElementById("ga-check-answer4");

gaCheckButton4.addEventListener("click", function () {

    const selectedAnswer4 = document.querySelector(
        'input[name="ga-answer4"]:checked'
    );

    const feedback4 = document.getElementById("ga-answer-feedback4");

    if (selectedAnswer4 === null) {
        feedback4.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer4.value === "Dr. Rajendra Prasad") {

        if (gaQuestion4Answered === false) {
            gaScore++;
            gaQuestion4Answered = true;
            gaScoreDisplay.textContent = gaScore + " / 5";
        }

        feedback4.textContent =
            "Correct! Dr. Rajendra Prasad was the first President of India.";

    } else {
        feedback4.textContent =
            "Not quite! Think of the person who served as India's first President.";
    }

});


// Question 5: General Knowledge

const gaCheckButton5 = document.getElementById("ga-check-answer5");

gaCheckButton5.addEventListener("click", function () {

    const selectedAnswer5 = document.querySelector(
        'input[name="ga-answer5"]:checked'
    );

    const feedback5 = document.getElementById("ga-answer-feedback5");

    if (selectedAnswer5 === null) {
        feedback5.textContent = "Please select an answer first.";
        return;
    }

    if (selectedAnswer5.value === "Mars") {

        if (gaQuestion5Answered === false) {
            gaScore++;
            gaQuestion5Answered = true;
            gaScoreDisplay.textContent = gaScore + " / 5";
        }

        feedback5.textContent =
            "Correct! Mars is commonly known as the Red Planet.";

    } else {
        feedback5.textContent =
            "Not quite! Think of the planet with a reddish appearance.";
    }

});


// Reset General Awareness Practice

const gaResetButton = document.getElementById("ga-reset-practice");

gaResetButton.addEventListener("click", function () {

    gaScore = 0;
    gaScoreDisplay.textContent = "0 / 5";

    gaQuestion1Answered = false;
    gaQuestion2Answered = false;
    gaQuestion3Answered = false;
    gaQuestion4Answered = false;
    gaQuestion5Answered = false;

    for (let i = 1; i <= 5; i++) {

        const selectedAnswer = document.querySelector(
            'input[name="ga-answer' + i + '"]:checked'
        );

        if (selectedAnswer !== null) {
            selectedAnswer.checked = false;
        }

        document.getElementById(
            "ga-answer-feedback" + i
        ).textContent = "";

    }

});



// Innovation & Entrepreneurship Practice

let ieScore = 0;

let ieQuestion1Answered = false;
let ieQuestion2Answered = false;
let ieQuestion3Answered = false;
let ieQuestion4Answered = false;
let ieQuestion5Answered = false;

const ieScoreDisplay = document.getElementById("ie-score");

const ieCheckAnswer1 = document.getElementById("ie-check-answer1");
const ieCheckAnswer2 = document.getElementById("ie-check-answer2");
const ieCheckAnswer3 = document.getElementById("ie-check-answer3");
const ieCheckAnswer4 = document.getElementById("ie-check-answer4");
const ieCheckAnswer5 = document.getElementById("ie-check-answer5");

function updateIEScore() {
    ieScoreDisplay.textContent = ieScore + " / 5";
}

// Question 1
ieCheckAnswer1.addEventListener("click", function () {
    const selectedAnswer = document.querySelector('input[name="ie-answer1"]:checked');
    const feedback = document.getElementById("ie-answer-feedback1");

    if (!selectedAnswer) {
        feedback.textContent = "Please select an answer first.";
        return;
    }

    if (ieQuestion1Answered) return;

    if (selectedAnswer.value === "b") {
        feedback.textContent = "Correct! Entrepreneurship involves identifying opportunities and creating business ventures.";
        ieScore++;
    } else {
        feedback.textContent = "Incorrect. Entrepreneurship involves identifying opportunities and creating business ventures.";
    }

    updateIEScore();
});

// Question 2
ieCheckAnswer2.addEventListener("click", function () {
    const selectedAnswer = document.querySelector('input[name="ie-answer2"]:checked');
    const feedback = document.getElementById("ie-answer-feedback2");

    if (!selectedAnswer) {
        feedback.textContent = "Please select an answer first.";
        return;
    }

    if (ieQuestion2Answered) return;

    if (selectedAnswer.value === "c") {
        feedback.textContent = "Correct! Innovation applies new ideas to create value.";
        ieScore++;
    } else {
        feedback.textContent = "Incorrect. Innovation involves introducing or applying new ideas that create value.";
    }

    updateIEScore();
});

// Question 3
ieCheckAnswer3.addEventListener("click", function () {
    const selectedAnswer = document.querySelector('input[name="ie-answer3"]:checked');
    const feedback = document.getElementById("ie-answer-feedback3");

    if (!selectedAnswer) {
        feedback.textContent = "Please select an answer first.";
        return;
    }

    if (ieQuestion3Answered) return;

    if (selectedAnswer.value === "a") {
        feedback.textContent = "Correct! A startup is a newly established business developing a product or service.";
        ieScore++;
    } else {
        feedback.textContent = "Incorrect. A startup is a newly established business developing a product or service.";
    }

    updateIEScore();
});

// Question 4
ieCheckAnswer4.addEventListener("click", function () {
    const selectedAnswer = document.querySelector('input[name="ie-answer4"]:checked');
    const feedback = document.getElementById("ie-answer-feedback4");

    if (!selectedAnswer) {
        feedback.textContent = "Please select an answer first.";
        return;
    }

    if (ieQuestion4Answered) return;

    if (selectedAnswer.value === "d") {
        feedback.textContent = "Correct! A business model explains how a business creates, delivers and captures value.";
        ieScore++;
    } else {
        feedback.textContent = "Incorrect. A business model explains how a business creates, delivers and captures value.";
    }

    updateIEScore();
});

// Question 5
ieCheckAnswer5.addEventListener("click", function () {
    const selectedAnswer = document.querySelector('input[name="ie-answer5"]:checked');
    const feedback = document.getElementById("ie-answer-feedback5");

    if (!selectedAnswer) {
        feedback.textContent = "Please select an answer first.";
        return;
    }

    if (ieQuestion5Answered) return;

    if (selectedAnswer.value === "b") {
        feedback.textContent = "Correct! AIM promotes innovation and entrepreneurship in India.";
        ieScore++;
    } else {
        feedback.textContent = "Incorrect. AIM promotes innovation and entrepreneurship in India.";
    }

    updateIEScore();
});

// Reset Practice
document.getElementById("ie-reset-practice").addEventListener("click", function () {
    ieScore = 0;

    ieQuestion1Answered = false;
    ieQuestion2Answered = false;
    ieQuestion3Answered = false;
    ieQuestion4Answered = false;
    ieQuestion5Answered = false;

    updateIEScore();

    for (let i = 1; i <= 5; i++) {
        document.querySelectorAll('input[name="ie-answer' + i + '"]').forEach(function (radio) {
            radio.checked = false;
        });

        document.getElementById("ie-answer-feedback" + i).textContent = "";
    }
});