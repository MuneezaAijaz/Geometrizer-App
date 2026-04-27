var PI = 3.142;

function calculate() {
  var input   = document.getElementById('radius').value;
  var error   = document.getElementById('error-msg');
  var results = document.getElementById('results');

  if (input === '' || isNaN(input) || Number(input) <= 0) {
    error.classList.add('visible');
    results.classList.remove('visible');
    return;
  }

  error.classList.remove('visible');

  var r = Number(input);
  document.getElementById('circ-out').textContent = (2 * PI * r).toFixed(2);
  document.getElementById('area-out').textContent  = (PI * r * r).toFixed(2);

  results.classList.add('visible');
}

document.getElementById('radius').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') calculate();
});