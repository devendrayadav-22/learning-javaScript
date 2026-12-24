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
  //check the input is valid number or not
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

  //---Convert height cm into meter
  let heightInMeter;
  if (unitValue === "cm") {
    heightInMeter = heightValue / 100;
  } else {
    heightInMeter = heightValue;
  }
  console.log(`${heightInMeter} in meter`);

  //-----calculate BMI-------
  const BMI = weightValue / (heightInMeter ** 2).toFixed(2);
  console.log(BMI);

  //-----------remove all category classes
  BMICategory.classList.remove(
    "underweight", "normal", "overweight", "obesity"
  );

  // -------Assign Category and respective color according to BMI
  let category;
  if (BMI < 18.5) {
    category = "Underweight";
    BMICategory.classList.add("underweight");
  } else if (BMI < 25) {
    category = "Normal Weight";
    // BMICategory.style.color = "green";
    BMICategory.classList.add("normal");
  } else if (BMI < 30) {
    category = "OverWeight";
    BMICategory.classList.add("overweight");
  } else {
    category = "Obesity";
    BMICategory.classList.add("obesity");
  }
  console.log(category);

  BMIValue.textContent = BMI.toFixed(2);
  BMICategory.textContent = category;
});
