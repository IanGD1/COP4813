const missions = [
    {
        title: "The No Internet Problem",
        category: "Network Troubleshooting",
        description: "An employee reports that their computer cannot access the internet, even though other computers in the office are working.",
        symptoms: [
            "The computer is connected to the network.",
            "Websites will not load.",
            "Other employees can access the internet normally."
        ],
        steps: [
            {
                prompt: "What should you check first?",
                options: [
                    {
                        text: "Check whether the computer has a valid IP address.",
                        correct: true,
                        feedback: "Correct! Checking the IP configuration helps determine whether the computer is communicating properly with the network.",
                        points: 10
                    },
                    {
                        text: "Immediately replace the network card.",
                        correct: false,
                        feedback: "Replacing hardware without diagnosing the problem first is unnecessary. Start with basic network troubleshooting.",
                        points: -3
                    },
                    {
                        text: "Reinstall the operating system.",
                        correct: false,
                        feedback: "Reinstalling the operating system is an extreme step. You should investigate the network connection first.",
                        points: -3
                    }
                ]
            },
            {
                prompt: "You discover the computer has an incorrect IP configuration. What should you do?",
                options: [
                    {
                        text: "Run ipconfig /release followed by ipconfig /renew.",
                        correct: true,
                        feedback: "Excellent! These commands request a new IP address from the DHCP server and may restore network connectivity.",
                        points: 10
                    },
                    {
                        text: "Disable the computer's firewall permanently.",
                        correct: false,
                        feedback: "Disabling the firewall is not an appropriate fix for an incorrect IP configuration and creates a security risk.",
                        points: -3
                    },
                    {
                        text: "Change the monitor resolution.",
                        correct: false,
                        feedback: "Display settings have nothing to do with the computer's IP configuration.",
                        points: -3
                    }
                ]
            }
        ]
    },
    {
        title: "The Slow Computer",
        category: "Performance Troubleshooting",
        description: "A user complains that their computer has become extremely slow. Applications take a long time to open, and the system frequently freezes.",
        symptoms: [
            "Applications respond slowly.",
            "The computer occasionally freezes.",
            "The user recently installed several new programs."
        ],
        steps: [
            {
                prompt: "What is a good first step to identify the cause?",
                options: [
                    {
                        text: "Open Task Manager and inspect CPU, memory, and disk usage.",
                        correct: true,
                        feedback: "Correct! Task Manager can reveal whether a process is consuming too many system resources.",
                        points: 10
                    },
                    {
                        text: "Immediately purchase a new computer.",
                        correct: false,
                        feedback: "Replacing the computer should not be the first response. Diagnose the performance issue before recommending new hardware.",
                        points: -3
                    },
                    {
                        text: "Delete random system files.",
                        correct: false,
                        feedback: "Deleting system files can damage the operating system. Use diagnostic tools instead.",
                        points: -3
                    }
                ]
            },
            {
                prompt: "Task Manager shows an unnecessary application using excessive memory. What should you do?",
                options: [
                    {
                        text: "Close the unnecessary application and review startup programs.",
                        correct: true,
                        feedback: "Good decision! Closing unnecessary applications and reducing startup programs can free memory and improve performance.",
                        points: 10
                    },
                    {
                        text: "End every process listed in Task Manager.",
                        correct: false,
                        feedback: "Ending important Windows processes can cause instability. Only close processes you understand and do not need.",
                        points: -3
                    },
                    {
                        text: "Disconnect the computer from the network permanently.",
                        correct: false,
                        feedback: "Disconnecting from the network does not address excessive memory usage.",
                        points: -3
                    }
                ]
            }
        ]
    },
    {
        title: "The IP Address Conflict",
        category: "Network Configuration",
        description: "Two computers in an office are experiencing intermittent network connectivity. You suspect both devices may be using the same IP address.",
        symptoms: [
            "Both computers occasionally lose network access.",
            "A duplicate IP address warning appears.",
            "The problem started after a new device was installed."
        ],
        steps: [
            {
                prompt: "How should you begin investigating the issue?",
                options: [
                    {
                        text: "Use ipconfig to inspect the IP addresses on both computers.",
                        correct: true,
                        feedback: "Correct! Comparing their IP configurations helps identify whether both devices are using the same address.",
                        points: 10
                    },
                    {
                        text: "Replace the office router immediately.",
                        correct: false,
                        feedback: "A router replacement is premature. First verify whether the computers actually have conflicting IP addresses.",
                        points: -3
                    },
                    {
                        text: "Uninstall the computers' web browsers.",
                        correct: false,
                        feedback: "Web browsers do not cause duplicate IP address conflicts.",
                        points: -3
                    }
                ]
            },
            {
                prompt: "You confirm both computers have the same manually assigned IP address. What is the best solution?",
                options: [
                    {
                        text: "Assign one computer a unique IP address within the correct network range.",
                        correct: true,
                        feedback: "Exactly! Every device on the same network needs a unique IP address. Correcting the duplicate should resolve the conflict.",
                        points: 10
                    },
                    {
                        text: "Give both computers the same new IP address.",
                        correct: false,
                        feedback: "That would create another conflict. Each device must have its own unique IP address.",
                        points: -3
                    },
                    {
                        text: "Remove the network cables from both computers.",
                        correct: false,
                        feedback: "Disconnecting the computers does not fix the underlying configuration problem.",
                        points: -3
                    }
                ]
            }
        ]
    },
    {
        title: "The Suspicious Email",
        category: "Cybersecurity",
        description: "An employee receives an email claiming their company account will be disabled unless they immediately click a link and enter their password.",
        symptoms: [
            "The email creates a sense of urgency.",
            "The sender's address looks unfamiliar.",
            "The message contains a suspicious login link."
        ],
        steps: [
            {
                prompt: "What should the employee do first?",
                options: [
                    {
                        text: "Avoid clicking the link and report the email to IT.",
                        correct: true,
                        feedback: "Correct! Reporting suspicious messages allows IT to investigate possible phishing attempts without exposing account credentials.",
                        points: 10
                    },
                    {
                        text: "Click the link to see whether it looks legitimate.",
                        correct: false,
                        feedback: "Clicking suspicious links can expose users to credential theft or malicious websites.",
                        points: -3
                    },
                    {
                        text: "Reply with their account password to verify their identity.",
                        correct: false,
                        feedback: "Never send passwords through email. Legitimate IT staff should never request a user's password this way.",
                        points: -3
                    }
                ]
            },
            {
                prompt: "The employee already clicked the link and entered their password. What should IT do?",
                options: [
                    {
                        text: "Reset the password, secure the account, and investigate suspicious activity.",
                        correct: true,
                        feedback: "Excellent! Resetting the compromised password and reviewing account activity helps limit further damage.",
                        points: 10
                    },
                    {
                        text: "Ignore the incident because the employee closed the website.",
                        correct: false,
                        feedback: "Closing the website does not undo the exposure. The account may already be compromised.",
                        points: -3
                    },
                    {
                        text: "Ask the employee to forward their password to the IT department.",
                        correct: false,
                        feedback: "IT should never collect passwords from employees. Use approved account recovery and security procedures.",
                        points: -3
                    }
                ]
            }
        ]
    },
    {
        title: "The Computer Will Not Start",
        category: "Hardware Troubleshooting",
        description: "A desktop computer will not power on. The user reports that the computer was working normally the previous day.",
        symptoms: [
            "The monitor displays no signal.",
            "The computer shows no obvious signs of power.",
            "The user reports no recent software changes."
        ],
        steps: [
            {
                prompt: "What should you check before opening the computer?",
                options: [
                    {
                        text: "Verify the power cable, outlet, and power switch.",
                        correct: true,
                        feedback: "Correct! Always check basic power connections before attempting more complicated hardware repairs.",
                        points: 10
                    },
                    {
                        text: "Immediately replace the motherboard.",
                        correct: false,
                        feedback: "A motherboard replacement is premature. A loose cable or faulty outlet could be the actual problem.",
                        points: -3
                    },
                    {
                        text: "Reinstall Windows using a USB drive.",
                        correct: false,
                        feedback: "A computer that receives no power cannot boot from a Windows installation drive. Investigate the power issue first.",
                        points: -3
                    }
                ]
            },
            {
                prompt: "The power connections are correct, but the computer still shows no signs of power. What should you investigate next?",
                options: [
                    {
                        text: "Have a qualified technician test the power supply and inspect internal connections safely.",
                        correct: true,
                        feedback: "Good troubleshooting! A failed power supply or loose internal connection could prevent startup. Follow proper electrical safety procedures.",
                        points: 10
                    },
                    {
                        text: "Open the power supply and attempt to repair its internal components.",
                        correct: false,
                        feedback: "Power supplies can retain dangerous electrical charges. Do not open or attempt internal repairs on one.",
                        points: -3
                    },
                    {
                        text: "Replace the keyboard and mouse.",
                        correct: false,
                        feedback: "The keyboard and mouse do not explain why the computer has no signs of power.",
                        points: -3
                    }
                ]
            }
        ]
    }
];

let currentMission = 0;
let currentStep = 0;
let score = 0;
let answered = false;

const welcomeScreen = document.getElementById("welcome-screen");
const gameScreen = document.getElementById("game-screen");
const resultsScreen = document.getElementById("results-screen");

const startButton = document.getElementById("start-button");
const continueButton = document.getElementById("continue-button");
const restartButton = document.getElementById("restart-button");

const missionNumber = document.getElementById("mission-number");
const scoreDisplay = document.getElementById("score-display");
const progressBar = document.getElementById("progress-bar");

const missionTitle = document.getElementById("mission-title");
const missionCategory = document.getElementById("mission-category");
const missionDescription = document.getElementById("mission-description");
const symptomsList = document.getElementById("symptoms-list");
const actionButtons = document.getElementById("action-buttons");

const feedbackBox = document.getElementById("feedback-box");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackText = document.getElementById("feedback-text");

function showScreen(screen) {
    welcomeScreen.classList.remove("active");
    gameScreen.classList.remove("active");
    resultsScreen.classList.remove("active");

    screen.classList.add("active");
}

function startGame() {
    currentMission = 0;
    currentStep = 0;
    score = 0;

    scoreDisplay.textContent = score;

    showScreen(gameScreen);
    displayStep();
}

function displayStep() {
    const mission = missions[currentMission];
    const step = mission.steps[currentStep];

    answered = false;

    missionNumber.textContent =
        `MISSION ${currentMission + 1}/${missions.length} • STEP ${currentStep + 1}/${mission.steps.length}`;

    scoreDisplay.textContent = score;

    missionTitle.textContent = mission.title;
    missionCategory.textContent = mission.category;
    missionDescription.textContent = mission.description;

    symptomsList.innerHTML = "";

    mission.symptoms.forEach(symptom => {
        const li = document.createElement("li");
        li.textContent = symptom;
        symptomsList.appendChild(li);
    });

    const totalSteps = missions.reduce(
        (total, item) => total + item.steps.length, 0
    );

    const completedSteps = missions
        .slice(0, currentMission)
        .reduce((total, item) => total + item.steps.length, 0) + currentStep;

    progressBar.style.width =
        `${(completedSteps / totalSteps) * 100}%`;

    actionButtons.innerHTML = "";

    const prompt = document.createElement("h3");
    prompt.textContent = step.prompt;
    actionButtons.appendChild(prompt);

    const shuffledOptions = [...step.options];

// Randomize the order of the answer choices
for (let i = shuffledOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledOptions[i], shuffledOptions[j]] =
        [shuffledOptions[j], shuffledOptions[i]];
}

shuffledOptions.forEach(option => {
        const button = document.createElement("button");
        button.className = "action-button";
        button.textContent = option.text;

        button.addEventListener("click", () => {
            chooseAction(option, button);
        });

        actionButtons.appendChild(button);
    });

    feedbackBox.classList.add("hidden");
    feedbackBox.classList.remove("visible", "correct", "incorrect");
    continueButton.classList.remove("visible");
}

function chooseAction(option, selectedButton) {
    if (answered) return;

    answered = true;

    score = Math.max(0, score + option.points);
    scoreDisplay.textContent = score;

    const buttons = actionButtons.querySelectorAll(".action-button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    selectedButton.classList.add(
        option.correct ? "correct-choice" : "incorrect-choice"
    );

    feedbackBox.classList.remove("hidden", "correct", "incorrect");
    feedbackBox.classList.add("visible");

    feedbackBox.classList.add(
        option.correct ? "correct" : "incorrect"
    );

    feedbackTitle.textContent = option.correct
        ? "Correct Decision!"
        : "Not the Best Choice";

    feedbackText.textContent = option.feedback;

    continueButton.textContent =
        currentMission === missions.length - 1 &&
        currentStep === missions[currentMission].steps.length - 1
            ? "View Final Results"
            : "Continue";
    
    continueButton.classList.add("visible");
}

function nextStep() {
    if (!answered) return;

    const mission = missions[currentMission];

    if (currentStep < mission.steps.length - 1) {
        currentStep++;
        displayStep();
        return;
    }

    if (currentMission < missions.length - 1) {
        currentMission++;
        currentStep = 0;
        displayStep();
        return;
    }

    showResults();
}

function showResults() {
    showScreen(resultsScreen);

    const totalSteps = missions.reduce(
        (total, mission) => total + mission.steps.length, 0
    );

    const percentage = Math.round((score / (totalSteps * 10)) * 100);

    document.getElementById("final-score").textContent =
        `${percentage}%`;

    document.getElementById("completed-missions").textContent =
        `${missions.length} / ${missions.length}`;

    let rating;
    let message;

    if (percentage >= 90) {
        rating = "Excellent IT Technician!";
        message = "Outstanding work! You demonstrated strong troubleshooting and problem-solving skills.";
    } else if (percentage >= 75) {
        rating = "Skilled Technician";
        message = "Good job! You handled most situations correctly. Keep practicing to improve your skills.";
    } else if (percentage >= 50) {
        rating = "Technician in Training";
        message = "You have a good start, but reviewing troubleshooting procedures will help you improve.";
    } else {
        rating = "Needs More Practice";
        message = "Keep learning! Every IT technician improves through practice and experience.";
    }

    document.getElementById("performance-rating").textContent = rating;
    document.getElementById("results-message").textContent = message;

    let highScore = 0;

    try {
        highScore = Number(localStorage.getItem("itTroubleshooterHighScore")) || 0;

        if (percentage > highScore) {
            highScore = percentage;
            localStorage.setItem("itTroubleshooterHighScore", highScore);
        }
    } catch (error) {
        console.warn("High score could not be saved in this browser.");
    }

    document.getElementById("high-score").textContent =
        `${highScore}%`;

    progressBar.style.width = "100%";
}

startButton.addEventListener("click", startGame);
continueButton.addEventListener("click", nextStep);
restartButton.addEventListener("click", startGame);
