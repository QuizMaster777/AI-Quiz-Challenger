const quizQuestions = {
    level1: [
        { question: "What does 'AI' stand for?", options: ["Artificial Intelligence", "Algorithmic Innovation", "Automated Interface", "Advanced Integration"], answer: 0 },
        { question: "Which of the following is a type of AI?", options: ["Deep Learning", "Shallow Learning", "Broad Learning", "Surface Learning"], answer: 0 },
        { question: "What is a neural network inspired by?", options: ["A computer chip", "The human brain", "A plant's root system", "A spider's web"], answer: 1 },
        { question: "What is a chatbot?", options: ["A robot that cleans floors", "A program that simulates human conversation", "A type of computer virus", "A tool for editing videos"], answer: 1 },
        { question: "What is the goal of AI?", options: ["To replace all human jobs", "To make machines think and act like humans", "To create robots for war", "To control the world"], answer: 1 },
        { question: "Which famous chess-playing AI beat Garry Kasparov?", options: ["AlphaGo", "Watson", "Deep Blue", "Siri"], answer: 2 },
        { question: "What is Machine Learning?", options: ["A type of programming language", "A subset of AI that allows systems to learn from data", "A method for building robots", "A way to organize files"], answer: 1 },
        { question: "What is NLP in AI?", options: ["Neural Logic Programming", "Network Learning Protocol", "New Language Pathways", "Natural Language Processing"], answer: 3 },
        { question: "Who is considered a pioneer of AI?", options: ["Albert Einstein", "Thomas Edison", "Nikola Tesla", "Alan Turing"], answer: 3 },
        { question: "What is Computer Vision?", options: ["A new type of monitor", "A program for graphic design", "An AI field that helps computers see and interpret images", "A system for tracking viruses"], answer: 2 }
    ],
    level2: [
        { question: "What is the Turing Test?", options: ["A speed test for computers", "A test to determine if a machine can exhibit human-like intelligence", "A security protocol for AI systems", "A test for computer viruses"], answer: 1 },
        { question: "What is a training dataset in machine learning?", options: ["A gym workout plan for programmers", "A collection of quiz questions", "A large set of data used to train an AI model", "A list of computer commands"], answer: 2 },
        { question: "What is Reinforcement Learning?", options: ["A type of weightlifting exercise", "An AI method where a system learns by trial and error", "A method for strengthening computer hardware", "A way to back up data"], answer: 1 },
        { question: "What is a neuron in a neural network?", options: ["A data storage unit", "A software bug", "A fundamental unit that processes information", "A type of electrical wire"], answer: 2 },
        { question: "What is Deep Learning a subfield of?", options: ["Cybersecurity", "Machine Learning", "Robotics", "Data Science"], answer: 1 },
        { question: "What is an algorithm?", options: ["A type of computer hardware", "A video game character", "A set of rules or steps to solve a problem", "A way to save a file"], answer: 2 },
        { question: "What is supervised learning?", options: ["Learning without any guidance", "Learning with a labeled dataset where the correct answers are known", "A type of learning done in a classroom", "Learning under a supervisor"], answer: 1 },
        { question: "What is unsupervised learning?", options: ["Learning with supervision", "Learning with an unlabeled dataset to find patterns", "A type of learning done alone", "Learning without a computer"], answer: 1 },
        { question: "Which company developed the AI model BERT?", options: ["Microsoft", "Google", "Amazon", "Apple"], answer: 1 },
        { question: "What does the Big Data term refer to?", options: ["A big database", "A type of large computer", "A viral internet trend", "Extremely large and complex datasets"], answer: 3 }
    ],
    level3: [
        { question: "What is Generative AI?", options: ["AI that analyzes existing data", "AI that creates new, original content like text or images", "AI that controls robots", "AI that plays games"], answer: 1 },
        { question: "What is a convolutional neural network primarily used for?", options: ["Text generation", "Voice recognition", "Image and video analysis", "Financial prediction"], answer: 2 },
        { question: "What is prompt engineering?", options: ["A type of software development", "Designing effective prompts for AI models like ChatGPT", "Building AI hardware", "Training AI models from scratch"], answer: 1 },
        { question: "What is an ethical dilemma in AI?", options: ["Choosing which programming language to use", "Deciding how to ensure AI systems are fair and safe for everyone", "Figuring out the best way to store data", "Selecting the right computer to run AI on"], answer: 1 },
        { question: "What is Transfer Learning?", options: ["Moving data between two computers", "Using a pre-trained model for a new, related task", "Learning a new programming language", "Training an AI model from zero knowledge"], answer: 1 },
        { question: "What is the Singularity in AI?", options: ["A type of AI algorithm", "A programming error", "A specific type of neural network", "A hypothetical future point where AI surpasses human intelligence"], answer: 3 },
        { question: "What is a recurrent neural network best suited for?", options: ["Image recognition", "Playing chess", "Solving math problems", "Processing sequential data like text or speech"], answer: 3 },
        { question: "What is bias in AI?", options: ["A type of algorithm", "A programming style", "When an AI system makes unfair decisions due to skewed training data", "A physical component of a computer"], answer: 2 },
        { question: "What does GAN stand for in AI?", options: ["General AI Network", "Global Action Node", "Generative Adversarial Network", "Gradient Analysis Network"], answer: 2 },
        { question: "What is the ELIZA effect?", options: ["A type of computer virus", "The tendency to over-attribute human intelligence to a computer program", "A coding error that causes a crash", "The feeling of excitement when a program works"], answer: 1 }
    ]
};

const facts = [
    "Artificial intelligence has been a field of study since the 1950s.",
    "The first AI program was created in 1951 to play checkers.",
    "AI is used in daily life through navigation, recommendations, and voice assistants."
];

const levels = ["level1", "level2", "level3"];
const timers = {
    level1: 15,
    level2: 20,
    level3: 25
};
const scores = {
    level1: 0,
    level2: 0,
    level3: 0
};
const badgeByLevel = {
    beginner: "AI_Beginner.png.png",
    explorer: "AI_Explorer.png.png",
    master: "AI_Master.png.png"
};

let currentLevelIndex = 0;
let currentQuestionIndex = 0;
let totalScore = 0;
let timerId = null;
let username = "";
let leaderboard = [];
const LOCAL_LEADERBOARD_KEY = "quizLeaderboardFallback";
const apiBaseUrl = window.location.protocol === "file:"
    ? "http://localhost:3000"
    : window.location.origin;

const homePage = document.getElementById("home-page");
const quizPage = document.getElementById("quiz-page");
const levelCompletePage = document.getElementById("level-complete-page");
const resultPage = document.getElementById("result-page");

const startBtn = document.getElementById("start-btn");
const usernameInput = document.getElementById("username-input");

const welcomeMessage = document.getElementById("welcome-message");
const levelDisplay = document.getElementById("level-display");
const progressBarFill = document.getElementById("progress-bar-fill");
const questionCountDisplay = document.getElementById("question-count");
const timerDisplay = document.getElementById("timer");
const questionText = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option-btn");
const feedbackText = document.getElementById("feedback-text");
const correctAnswerText = document.getElementById("correct-answer-text");
const nextBtn = document.getElementById("next-btn");

const levelScoreDisplay = document.getElementById("level-score-display");
const engineeringFact = document.getElementById("engineering-fact");
const nextLevelBtn = document.getElementById("next-level-btn");

const resultUsernameDisplay = document.getElementById("result-username-display");
const totalScoreDisplay = document.getElementById("total-score-display");
const resultMessage = document.getElementById("result-message");
const badgeImage = document.getElementById("badge-image");
const leaderboardStatus = document.getElementById("leaderboard-status");
const leaderboardList = document.getElementById("leaderboard-list");
const restartBtn = document.getElementById("restart-btn");
const shareBtn = document.getElementById("share-btn");

function showPage(page) {
    document.querySelectorAll(".page").forEach(element => element.classList.remove("active-page"));
    page.classList.add("active-page");
}

function getLocalLeaderboard() {
    try {
        const parsed = JSON.parse(localStorage.getItem(LOCAL_LEADERBOARD_KEY) || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Failed to read local leaderboard:", error);
        return [];
    }
}

function saveLocalLeaderboard(entry) {
    const localEntries = [...getLocalLeaderboard(), entry];
    const bestScoresByName = new Map();

    localEntries.forEach(player => {
        const existing = bestScoresByName.get(player.name);
        if (!existing || player.score > existing.score) {
            bestScoresByName.set(player.name, player);
        }
    });

    const nextLeaderboard = Array.from(bestScoresByName.values())
        .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    localStorage.setItem(LOCAL_LEADERBOARD_KEY, JSON.stringify(nextLeaderboard));
    leaderboard = nextLeaderboard;
}

async function syncLocalLeaderboardToServer() {
    const localEntries = getLocalLeaderboard();

    if (!localEntries.length) {
        return;
    }

    for (const entry of localEntries) {
        const response = await fetch(`${apiBaseUrl}/api/leaderboard`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(entry)
        });

        if (!response.ok) {
            throw new Error(`Local leaderboard sync failed with ${response.status}`);
        }
    }

    localStorage.removeItem(LOCAL_LEADERBOARD_KEY);
}

async function fetchLeaderboard() {
    try {
        await syncLocalLeaderboardToServer();
        const response = await fetch(`${apiBaseUrl}/api/leaderboard`);
        if (!response.ok) {
            throw new Error(`Leaderboard request failed with ${response.status}`);
        }

        const data = await response.json();
        leaderboard = Array.isArray(data.leaderboard) ? data.leaderboard : [];
        leaderboardStatus.textContent = leaderboard.length
            ? "Shared leaderboard"
            : "No scores yet. Be the first on the board.";
    } catch (error) {
        console.error("Failed to fetch leaderboard:", error);
        leaderboard = getLocalLeaderboard();
        leaderboardStatus.textContent = leaderboard.length
            ? "Showing local leaderboard because the shared server is unavailable."
            : "Shared leaderboard is unavailable. Start the app with npm start.";
    }
}

async function submitLeaderboardEntry() {
    try {
        const response = await fetch(`${apiBaseUrl}/api/leaderboard`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name: username, score: totalScore })
        });

        if (!response.ok) {
            throw new Error(`Leaderboard update failed with ${response.status}`);
        }

        const data = await response.json();
        leaderboard = Array.isArray(data.leaderboard) ? data.leaderboard : [];
        leaderboardStatus.textContent = "Shared leaderboard";
    } catch (error) {
        console.error("Failed to update leaderboard:", error);
        saveLocalLeaderboard({ name: username, score: totalScore });
        leaderboardStatus.textContent = "Shared leaderboard is unavailable. This device is showing a local fallback list.";
    }
}

function displayLeaderboard() {
    leaderboardList.innerHTML = "";

    if (!leaderboard.length) {
        const li = document.createElement("li");
        li.textContent = "No leaderboard entries available.";
        leaderboardList.appendChild(li);
        return;
    }

    leaderboard.forEach((player, index) => {
        const li = document.createElement("li");
        li.textContent = `${index + 1}. ${player.name} - ${player.score} points`;
        leaderboardList.appendChild(li);
    });
}

function startQuiz() {
    username = usernameInput.value.trim();
    if (!username) {
        alert("Please enter your name to start the quiz.");
        return;
    }

    currentLevelIndex = 0;
    currentQuestionIndex = 0;
    totalScore = 0;
    clearInterval(timerId);

    Object.keys(scores).forEach(level => {
        scores[level] = 0;
    });

    showPage(quizPage);
    startLevel();
}

function startLevel() {
    currentQuestionIndex = 0;
    const currentLevel = levels[currentLevelIndex];
    levelDisplay.textContent = `Level ${currentLevelIndex + 1}`;
    welcomeMessage.textContent = `Good luck, ${username}!`;
    progressBarFill.style.width = "0%";
    loadQuestion();
}

function loadQuestion() {
    const currentLevel = levels[currentLevelIndex];
    const questions = quizQuestions[currentLevel];
    const questionData = questions[currentQuestionIndex];

    if (!questionData) {
        endLevel();
        return;
    }

    resetState();
    questionText.textContent = questionData.question;
    questionCountDisplay.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    progressBarFill.style.width = `${(currentQuestionIndex / questions.length) * 100}%`;

    optionButtons.forEach((button, index) => {
        button.textContent = questionData.options[index];
        button.onclick = () => checkAnswer(button, index);
        button.style.pointerEvents = "auto";
    });

    startTimer(timers[currentLevel]);
}

function startTimer(duration) {
    clearInterval(timerId);
    let timeLeft = duration;
    timerDisplay.textContent = timeLeft;

    timerId = setInterval(() => {
        timeLeft -= 1;
        timerDisplay.textContent = Math.max(timeLeft, 0);

        if (timeLeft <= 0) {
            clearInterval(timerId);
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    const currentLevel = levels[currentLevelIndex];
    const questionData = quizQuestions[currentLevel][currentQuestionIndex];
    const correctOption = questionData.answer;

    feedbackText.textContent = `Time is up, ${username}. Keep going.`;
    correctAnswerText.textContent = `The correct answer is: ${questionData.options[correctOption]}`;
    optionButtons[correctOption].classList.add("correct");

    disableOptions();
    nextBtn.style.display = "block";
}

function checkAnswer(selectedBtn, selectedIndex) {
    clearInterval(timerId);
    disableOptions();

    const currentLevel = levels[currentLevelIndex];
    const questionData = quizQuestions[currentLevel][currentQuestionIndex];
    const isCorrect = selectedIndex === questionData.answer;

    if (isCorrect) {
        scores[currentLevel] += 1;
        selectedBtn.classList.add("correct");
        feedbackText.textContent = `Correct, ${username}.`;

        setTimeout(() => {
            goToNextQuestion();
        }, 1000);
        return;
    }

    selectedBtn.classList.add("wrong");
    optionButtons[questionData.answer].classList.add("correct");
    feedbackText.textContent = `Not quite, ${username}.`;
    correctAnswerText.textContent = `The correct answer is: ${questionData.options[questionData.answer]}`;
    nextBtn.style.display = "block";
}

function resetState() {
    nextBtn.style.display = "none";
    feedbackText.textContent = "";
    correctAnswerText.textContent = "";

    optionButtons.forEach(button => {
        button.classList.remove("correct", "wrong");
        button.style.pointerEvents = "auto";
    });
}

function disableOptions() {
    optionButtons.forEach(button => {
        button.style.pointerEvents = "none";
    });
}

function goToNextQuestion() {
    currentQuestionIndex += 1;
    loadQuestion();
}

function endLevel() {
    clearInterval(timerId);

    const currentLevel = levels[currentLevelIndex];
    const levelScore = scores[currentLevel];
    totalScore += levelScore;

    levelScoreDisplay.textContent = `Your score for Level ${currentLevelIndex + 1}: ${levelScore} / ${quizQuestions[currentLevel].length}`;
    engineeringFact.textContent = facts[currentLevelIndex];
    nextLevelBtn.textContent = currentLevelIndex >= levels.length - 1 ? "See Results" : "Go to Next Level";

    showPage(levelCompletePage);
}

function goToNextLevel() {
    currentLevelIndex += 1;

    if (currentLevelIndex < levels.length) {
        showPage(quizPage);
        startLevel();
        return;
    }

    showResults();
}

function getBadge() {
    const totalQuestions = levels.reduce((count, level) => count + quizQuestions[level].length, 0);
    const scorePercentage = (totalScore / totalQuestions) * 100;

    if (scorePercentage >= 80) {
        return badgeByLevel.master;
    }

    if (scorePercentage >= 50) {
        return badgeByLevel.explorer;
    }

    return badgeByLevel.beginner;
}

function getResultText() {
    const totalQuestions = levels.reduce((count, level) => count + quizQuestions[level].length, 0);
    const scorePercentage = (totalScore / totalQuestions) * 100;

    if (scorePercentage >= 90) {
        return `Excellent work, ${username}. You are an AI star.`;
    }

    if (scorePercentage >= 70) {
        return `Great job, ${username}. You are a true AI explorer.`;
    }

    if (scorePercentage >= 50) {
        return `Well done, ${username}. A solid start to your AI journey.`;
    }

    return `Good effort, ${username}. Every expert was once a beginner.`;
}

async function showResults() {
    showPage(resultPage);

    resultUsernameDisplay.textContent = `${username}'s Result`;
    totalScoreDisplay.textContent = `Total Score: ${totalScore}`;
    resultMessage.textContent = getResultText();
    badgeImage.src = getBadge();
    badgeImage.alt = "Achievement Badge";

    await submitLeaderboardEntry();
    displayLeaderboard();
}

function restartQuiz() {
    clearInterval(timerId);
    showPage(homePage);
}

async function shareResult() {
    const resultText = `I scored ${totalScore} on the AI Quiz Challenge. Can you beat my score? #AIQuizChallenge`;

    if (!navigator.clipboard) {
        alert(resultText);
        return;
    }

    try {
        await navigator.clipboard.writeText(resultText);
        alert("Results copied to clipboard. You can now paste and share.");
    } catch (error) {
        console.error("Could not copy text:", error);
        alert(resultText);
    }
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", goToNextQuestion);
nextLevelBtn.addEventListener("click", goToNextLevel);
restartBtn.addEventListener("click", restartQuiz);
shareBtn.addEventListener("click", shareResult);

window.addEventListener("load", async () => {
    showPage(homePage);
    await fetchLeaderboard();
    displayLeaderboard();
});
