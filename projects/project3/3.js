const form = document.querySelector("form");
form.addEventListener("submit", function (e) {
    e.preventDefault()
  const weight = parseInt(document.querySelector("#weight").value);
  const height = parseInt(document.querySelector("#height").value);
  const results = document.querySelector("#results");

  if (weight < 0 || weight === "" || isNaN(weight)) {
    results.innerHTML = `Please enter a valid weight ${weight}`;
  } else if (height < 0 || height === "" || isNaN(height)) {
    results.innerHTML = `Please enter a valid weight ${weight}`;
  }
  else{
   const BMI = (weight / ((height / 100) ** 2)).toFixed(2);
    results.innerHTML=`<span> Your BMI is ${BMI}</span>`
  }
});
