let scores = { red: 0, blue: 0, green: 0, yellow: 0 };

const startBtn = document.getElementById("start-btn");
const eventTitle = document.getElementById("event-title");
const eventImg = document.getElementById("event-img");
const consoleBox = document.getElementById("log-console");

function appendToConsole(message, type = "system") {
    const line = document.createElement("div");
    line.className = `log-line ${type}`;
    line.innerText = message;
    consoleBox.appendChild(line);
    consoleBox.scrollTop = consoleBox.scrollHeight;
    console.log(message); 
}

function updateScoreboard() {
    document.getElementById("score-red").innerText = scores.red;
    document.getElementById("score-blue").innerText = scores.blue;
    document.getElementById("score-green").innerText = scores.green;
    document.getElementById("score-yellow").innerText = scores.yellow;
}

function startSportsDay() {
    startBtn.disabled = true;
    scores = { red: 0, blue: 0, green: 0, yellow: 0 };
    updateScoreboard();
    
    OpeningCeremony(Race100M);
}

function OpeningCeremony(callback) {
    eventTitle.innerText = "Event: Opening Ceremony 🎉";
    eventImg.src = "./images/stadium.jpg";

    appendToConsole("▶ Initializing Opening Ceremony...", "system");
    appendToConsole("Scores initialized: Red:0, Blue:0, Green:0, Yellow:0", "score");

    setTimeout(() => {
        appendToConsole("🏆 Opening Ceremony completed successfully. Let the games begin!", "system");
        callback(scores, LongJump);
    }, 1000);
}

function Race100M(currentScores, callback) {
    eventTitle.innerText = "Event: 100M Sprint 🏃‍♂️";
    eventImg.src = "./images/stadium2.jpg"; 

    appendToConsole("▶ Race 100M is underway. Generating dynamic athlete runtimes...", "event");

    setTimeout(() => {
        const times = {
            red: parseFloat((Math.random() * 5 + 10).toFixed(2)),
            blue: parseFloat((Math.random() * 5 + 10).toFixed(2)),
            green: parseFloat((Math.random() * 5 + 10).toFixed(2)),
            yellow: parseFloat((Math.random() * 5 + 10).toFixed(2))
        };

        appendToConsole(`Race Results -> Red: ${times.red}s, Blue: ${times.blue}s, Green: ${times.green}s, Yellow: ${times.yellow}s`, "system");

        const sortedTeams = Object.keys(times).sort((a, b) => times[a] - times[b]);

        scores[sortedTeams[0]] += 50; 
        scores[sortedTeams[1]] += 25; 

        appendToConsole(`🏆 100M Winner: ${sortedTeams[0].toUpperCase()} (+50 pts). Runner-up: ${sortedTeams[1].toUpperCase()} (+25 pts).`, "event");
        appendToConsole(`Updated Standings -> Red:${scores.red}, Blue:${scores.blue}, Green:${scores.green}, Yellow:${scores.yellow}`, "score");
        
        updateScoreboard();
        callback(scores, HighJump);
    }, 3000);
}

// 3. Long Jump Simulation Module
function LongJump(currentScores, callback) {
    eventTitle.innerText = "Event: Long Jump Pit 🏅";
    eventImg.src = "./images/stadium3.jpg"; // Long jump jump visual

    appendToConsole("▶ Long Jump event active. Choosing random performance metrics...", "event");

    setTimeout(() => {
        const colors = ["red", "blue", "green", "yellow"];
        const chosenColor = colors[Math.floor(Math.random() * colors.length)];

        scores[chosenColor] += 150;

        appendToConsole(`🎯 Lucky Jump! ${chosenColor.toUpperCase()} Team selected randomly for wild performance award.`, "event");
        appendToConsole(`${chosenColor.toUpperCase()} Team awarded +150 points!`, "system");
        appendToConsole(`Updated Standings -> Red:${scores.red}, Blue:${scores.blue}, Green:${scores.green}, Yellow:${scores.yellow}`, "score");

        updateScoreboard();
        callback(scores, AwardCeremony);
    }, 3000);
}

function HighJump(currentScores, callback) {
    eventTitle.innerText = "Event: High Jump Crossbar 🎽";
    eventImg.src = "./images/stadium3.jpg"; 

    appendToConsole("▶ High Jump event prompt initialized. Awaiting administrator evaluation response...", "event");

    setTimeout(() => {
        const userInput = prompt("Which team registered the highest jump clearing? (Choose: red, blue, green, yellow)");

        if (userInput && scores.hasOwnProperty(userInput.toLowerCase().trim())) {
            const finalColor = userInput.toLowerCase().trim();
            scores[finalColor] += 100;
            appendToConsole(`✅ Valid entry. ${finalColor.toUpperCase()} selected manually for clear jump allocation.`, "system");
            appendToConsole(`${finalColor.toUpperCase()} Team awarded +100 points!`, "event");
        } else {
            appendToConsole("❌ No input or invalid team color provided. No points allocated for High Jump.", "error");
        }

        appendToConsole(`Updated Standings -> Red:${scores.red}, Blue:${scores.blue}, Green:${scores.green}, Yellow:${scores.yellow}`, "score");
        
        updateScoreboard();
        callback(scores);
    }, 1000);
}

// 5. Final Award Ceremony Module
function AwardCeremony(finalScores) {
    eventTitle.innerText = "Event: Closing & Award Ceremony 🏆";
    eventImg.src = "./images/stadium3.jpg"; // Podium medals celebration

    appendToConsole("▶ Commencing Award Ceremony podium declarations...", "system");

    // Calculate maximum score ceiling to deduce the definitive winner
    const maxScore = Math.max(finalScores.red, finalScores.blue, finalScores.green, finalScores.yellow);
    const winners = Object.keys(finalScores).filter(team => finalScores[team] === maxScore);

    // Render podium declarations to UI
    setTimeout(() => {
        appendToConsole("==================================================", "system");
        appendToConsole("🏁 FINAL CONSOLIDATED RESULTS 🏁", "score");
        appendToConsole(`🔴 RED TEAM   : ${finalScores.red} pts`, "system");
        appendToConsole(`🔵 BLUE TEAM  : ${finalScores.blue} pts`, "system");
        appendToConsole(`🟢 GREEN TEAM : ${finalScores.green} pts`, "system");
        appendToConsole(`🟡 YELLOW TEAM: ${finalScores.yellow} pts`, "system");
        appendToConsole("==================================================", "system");

        if (winners.length === 4) {
            appendToConsole("🤝 Unbelievable! It's a 4-way global tie across all delegations!", "event");
        } else if (winners.length > 1) {
            appendToConsole(`🤝 Joint Winners: The tournament ends in a tie between: ${winners.map(w => w.toUpperCase()).join(", ")}!`, "event");
        } else {
            appendToConsole(`🏆 ULTIMATE CHAMPION: The ${winners[0].toUpperCase()} Team wins the tournament! 👑`, "event");
        }

        startBtn.disabled = false;
        startBtn.innerText = "🔄 Run Another Sports Simulation";
    }, 1500);
}
