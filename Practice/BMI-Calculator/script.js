const form = document.querySelector("form");
const age = document.querySelector("#age");
const height = document.querySelector("#height-val");
const unit = document.querySelector("#unit");
const weight = document.querySelector("#weight")

console.log(form);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("form submited");

    const gender = document.querySelector("input[name ='gender']:checked");
    console.log(gender?.value);
    console.log(Number(age.value));
    console.log(Number(height.value));
    console.log(unit.value);
    console.log(Number(weight.value));
});
