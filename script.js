// Stopwatch implementation
let startTime = 0;
let elapsed = 0;
let timerInterval = null;
let running = false;
const display = document.getElementById('display');
const startPauseBtn = document.getElementById('startPause');
const lapBtn = document.getElementById('lap');
const resetBtn = document.getElementById('reset');
const lapsList = document.getElementById('laps');

function formatTime(ms){
	const totalMs = Math.floor(ms);
	const minutes = Math.floor(totalMs / 60000);
	const seconds = Math.floor((totalMs % 60000) / 1000);
	const centi = Math.floor((totalMs % 1000) / 10);
	const mm = String(minutes).padStart(2,'0');
	const ss = String(seconds).padStart(2,'0');
	const cc = String(centi).padStart(2,'0');
	return `${mm}:${ss}.${cc}`;
}

function update(){
	elapsed = performance.now() - startTime;
	display.textContent = formatTime(elapsed);
}

function start(){
	startTime = performance.now() - elapsed;
	timerInterval = setInterval(update, 10);
	running = true;
	startPauseBtn.textContent = 'Pause';
	startPauseBtn.setAttribute('aria-pressed','true');
}

function pause(){
	clearInterval(timerInterval);
	elapsed = performance.now() - startTime;
	running = false;
	startPauseBtn.textContent = 'Start';
	startPauseBtn.setAttribute('aria-pressed','false');
}

function reset(){
	clearInterval(timerInterval);
	startTime = 0;
	elapsed = 0;
	running = false;
	display.textContent = '00:00.00';
	startPauseBtn.textContent = 'Start';
	startPauseBtn.setAttribute('aria-pressed','false');
	lapsList.innerHTML = '';
}

function recordLap(){
	if(!running) return;
	const li = document.createElement('li');
	const timeText = formatTime(elapsed);
	const count = lapsList.children.length + 1;
	li.innerHTML = `<span>Lap ${count}</span><span>${timeText}</span>`;
	lapsList.insertBefore(li, lapsList.firstChild);
}

startPauseBtn.addEventListener('click', ()=>{
	if(!running) start(); else pause();
});

lapBtn.addEventListener('click', ()=>{
	recordLap();
});

resetBtn.addEventListener('click', ()=>{
	reset();
});

// Keyboard shortcuts: Space = start/pause, L = lap, R = reset
document.addEventListener('keydown', (e)=>{
	if(e.code === 'Space'){
		e.preventDefault();
		if(!running) start(); else pause();
	} else if(e.key.toLowerCase() === 'l'){
		recordLap();
	} else if(e.key.toLowerCase() === 'r'){
		reset();
	}
});

