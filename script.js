function predict() {
  const value = document.getElementById('sludge').value;
  const output = document.getElementById('output');

  if (value === '') {
    output.innerHTML = '';
    return;
  }

  output.innerHTML =
    'ML Model Prediction: <b>' +
    value +
    '</b><br>Recommended Motor Speed: ' +
    (value === 'Liquid Sludge' ? 'Low' :
     value === 'Semi‑Solid Sludge' ? 'Medium' : 'High');
}
