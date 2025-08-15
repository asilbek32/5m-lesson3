
let intervalled = null;
let count = 0; 

document.getElementById("startButton").addEventListener("click", function() {
  if (intervalled === null) {
    intervalled = setInterval(() => {
      document.getElementById("counter").textContent = count;
      count++;
    }, 100);
  }
});

document.getElementById("stopButton").addEventListener("click", function() {
  clearInterval(intervalled);
  intervalled = null; 
  count = 0;
});