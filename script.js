// Mengambil elemen HTML
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

// Variabel waktu
let seconds = 0;
let minutes = 0;
let hours = 0;

// Menyimpan interval
let timer = null;

// Menampilkan waktu ke layar
function updateDisplay() {

    let h = String(hours).padStart(2, "0");
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");

    display.innerHTML = `${h} : ${m} : ${s}`;
}

// Fungsi stopwatch
function startTimer() {

    seconds++;

    if(seconds === 60){
        seconds = 0;
        minutes++;
    }

    if(minutes === 60){
        minutes = 0;
        hours++;
    }

    updateDisplay();

}

// Tombol Start
startBtn.addEventListener("click", function(){

    if(timer !== null){
        return;
    }

    timer = setInterval(startTimer,1000);

});

// Tombol Stop
stopBtn.addEventListener("click", function(){

    clearInterval(timer);
    timer = null;

});

// Tombol Reset
resetBtn.addEventListener("click", function(){

    clearInterval(timer);

    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

});

// Tampilan awal
updateDisplay();