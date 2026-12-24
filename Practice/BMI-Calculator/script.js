const form = document.querySelector("form");

const age = document.querySelector("#age");
const height = document.querySelector("#height-val");
const unit = document.querySelector("#unit");
const weight = document.querySelector("#weight");

const BMIValue = document.querySelector("#bmi-value");
const BMICategory = document.querySelector("#bmi-category");

// console.log(form);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("form submited");

  const gender = document.querySelector("input[name ='gender']:checked");
  const selectGender = gender?.value;
  const ageValue = Number(age.value);
  const heightValue = Number(height.value);
  const unitValue = unit.value;
  const weightValue = Number(weight.value);

  // console.log(Number.isFinite(ageVlaue));
  if (
    Number.isFinite(ageValue) &&
    ageValue >= 20 &&
    Number.isFinite(heightValue) &&
    heightValue > 0 &&
    Number.isFinite(weightValue) &&
    weightValue > 0
  ) {
    console.log("Valid inputs");
  } else {
    console.log("Invalid inputs");
  }

  let heightInMeter;
  if (unitValue === "cm") {
    heightInMeter = heightValue / 100;
  }
  else {
    heightInMeter = heightValue;
  }
  console.log(`${heightInMeter} in meter`);

  const BMI = weightValue / (heightInMeter ** 2).toFixed(2);
  console.log(BMI);
  
  let category;
  if (BMI < 18.5) {
    category = "Your are Underweight";
    
  }
  else if (BMI < 25) {
    category = "Your BMI is normal";
    
  }
  else if (BMI < 30) {
    category = "You are OverWeight";
    
  }
  else {
    category = "You are Obesity";
    
  }
  console.log(category);
  
  BMIValue.textContent = BMI.toFixed(2);
  BMICategory.textContent = category;
});
