let timerInterval;
let isWorkSession = true;
let sessionNumber = 1;
let remainingSeconds = 0;
let isRunning = false;
let sessionStartTime = null;
let statsWorkSessions = 0;
let statsBreakSessions = 0;
let statsWorkTime = 0;
let statsBreakTime = 0;
let statsPauses = 0;
const workDurationInput = document.getElementById('workDuration');
const breakDurationInput = document.getElementById('breakDuration');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resumeBtn = document.getElementById('resumeBtn');
const skipBtn = document.getElementById('skipBtn');
const resetBtn = document.getElementById('resetBtn');
const showStatsBtn = document.getElementById('showStatsBtn');
const currentSessionDisplay = document.getElementById('currentSessionDisplay');
const timeDisplay = document.getElementById('timeDisplay');
const sessionNumberDisplay = document.getElementById('sessionNumberDisplay');
const statisticsSection = document.getElementById('statisticsSection');
const totalWorkSessionsDisplay = document.getElementById('totalWorkSessions');
const totalBreakSessionsDisplay = document.getElementById('totalBreakSessions');
const totalWorkTimeDisplay = document.getElementById('totalWorkTime');
const totalBreakTimeDisplay = document.getElementById('totalBreakTime');
const totalPausesDisplay = document.getElementById('totalPauses');
const historyBody = document.getElementById('historyBody');
startBtn.addEventListener('click', startSession);
pauseBtn.addEventListener('click', pauseTimer);
resumeBtn.addEventListener('click', resumeTimer);
skipBtn.addEventListener('click', skipSession);
resetBtn.addEventListener('click', resetTimer);
showStatsBtn.addEventListener('click', toggleStats);
function startSession() {
    if (isRunning) {
        return;
    }
    let workMinutes = parseInt(workDurationInput.value, 10);
    let breakMinutes = parseInt(breakDurationInput.value, 10);
    if (isNaN(workMinutes) || isNaN(breakMinutes) || workMinutes <= 0 || breakMinutes <= 0) {
        return;
    }
    if (remainingSeconds === 0) {
        if (isWorkSession) {
            remainingSeconds = workMinutes * 60;
        } else {
            remainingSeconds = breakMinutes * 60;
        }
        sessionStartTime = new Date();
    }
    startTimer();
    updateLiveInfo();
    toggleButtonsState(true);
}
function startTimer() {
    isRunning = true;
    timerInterval = setInterval(processTick, 1000);
}
function processTick() {
    remainingSeconds--;
    updateDisplay();
    if (remainingSeconds <= 0) {
        endSession('Completed');
    }
}
function pauseTimer() {
    if (!isRunning) {
        return;
    }
    clearInterval(timerInterval);
    isRunning = false;
    pauseBtn.disabled = true;
    resumeBtn.disabled = false;
    statsPauses++;
    updateStatsDisplay();
}
function resumeTimer() {
    if (isRunning) {
        return;
    }
    startTimer();
    pauseBtn.disabled = false;
    resumeBtn.disabled = true;
}
function skipSession() {
    if (!sessionStartTime) {
        return;
    }
    clearInterval(timerInterval);
    endSession('Skipped');
}
function endSession(status) {
    let endTime = new Date();
    let durationInSeconds = calculateDuration(sessionStartTime, endTime);
    addHistoryEntry(sessionStartTime, endTime);
    updateStats(durationInSeconds);
    switchSession();
}
function calculateDuration(start, end) {
    return Math.floor((end - start) / 1000);
}
function addHistoryEntry(start, end) {
    let row = document.createElement('tr');
    let typeCell = document.createElement('td');
    if (isWorkSession) {
        typeCell.textContent = 'Work';
    } else {
        typeCell.textContent = 'Break';
    }
    let startCell = document.createElement('td');
    startCell.textContent = formatTime(start);
    let endCell = document.createElement('td');
    endCell.textContent = formatTime(end);
    row.appendChild(typeCell);
    row.appendChild(startCell);
    row.appendChild(endCell);
    if (historyBody.firstChild) {
        historyBody.insertBefore(row, historyBody.firstChild);
    } else {
        historyBody.appendChild(row);
    }
}
function formatTime(date) {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    if (hours < 10) {
        hours = '0' + hours;
    }
    if (minutes < 10) {
        minutes = '0' + minutes;
    }
    if (seconds < 10) {
        seconds = '0' + seconds;
    }
    return hours + ':' + minutes + ':' + seconds;
}
function formatDuration(totalSeconds) {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    let minutesStr = minutes;
    let secondsStr = seconds;
    if (minutes < 10) {
        minutesStr = '0' + minutes;
    }
    if (seconds < 10) {
        secondsStr = '0' + seconds;
    }
    return minutesStr + ':' + secondsStr;
}
function updateStats(durationSeconds) {
    if (isWorkSession) {
        statsWorkSessions++;
        statsWorkTime += durationSeconds;
    } else {
        statsBreakSessions++;
        statsBreakTime += durationSeconds;
    }
    updateStatsDisplay();
}
function updateStatsDisplay() {
    totalWorkSessionsDisplay.textContent = statsWorkSessions;
    totalBreakSessionsDisplay.textContent = statsBreakSessions;
    totalWorkTimeDisplay.textContent = formatDuration(statsWorkTime);
    totalBreakTimeDisplay.textContent = formatDuration(statsBreakTime);
    totalPausesDisplay.textContent = statsPauses;
}
function switchSession() {
    isWorkSession = !isWorkSession;
    if (isWorkSession) {
        sessionNumber++;
    }
    remainingSeconds = 0;
    isRunning = false;
    sessionStartTime = null;
    updateLiveInfo();
    updateDisplay();
    toggleButtonsState(false);
    startSession();
}
function toggleButtonsState(active) {
    startBtn.disabled = active;
    pauseBtn.disabled = !active;
    resumeBtn.disabled = true;
    skipBtn.disabled = !active;
}
function updateLiveInfo() {
    if (isWorkSession) {
        currentSessionDisplay.textContent = 'Work';
    } else {
        currentSessionDisplay.textContent = 'Break';
    }
    sessionNumberDisplay.textContent = sessionNumber;
}
function updateDisplay() {
    timeDisplay.textContent = formatDuration(remainingSeconds);
}
function toggleStats() {
    if (statisticsSection.style.display === 'none') {
        statisticsSection.style.display = 'block';
        showStatsBtn.textContent = 'Hide Statistics';
    } else {
        statisticsSection.style.display = 'none';
        showStatsBtn.textContent = 'Show Statistics';
    }
}
function resetTimer() {
    clearInterval(timerInterval);
    isWorkSession = true;
    sessionNumber = 1;
    remainingSeconds = 0;
    isRunning = false;
    sessionStartTime = null;
    statsWorkSessions = 0;
    statsBreakSessions = 0;
    statsWorkTime = 0;
    statsBreakTime = 0;
    statsPauses = 0;
    workDurationInput.value = '25';
    breakDurationInput.value = '5';
    historyBody.innerHTML = '';
    updateStatsDisplay();
    currentSessionDisplay.textContent = 'Not Started';
    sessionNumberDisplay.textContent = '0';
    timeDisplay.textContent = '00:00';
    toggleButtonsState(false);
    pauseBtn.disabled = true;
    skipBtn.disabled = true;
}