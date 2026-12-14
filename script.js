// Update the displayed values when the sliders move.
document.addEventListener("DOMContentLoaded", function () {
    const weightInput = document.getElementById("weight");
    const heightInput = document.getElementById("height");
    const calculateButton = document.getElementById("calculate-btn");

    weightInput.addEventListener("input", function () {
        document.getElementById("weight-value").textContent = this.value + " kg";
    });

    heightInput.addEventListener("input", function () {
        document.getElementById("height-value").textContent = this.value + " cm";
    });

    calculateButton.addEventListener("click", calculator);

    // Show a result for the default values when the page opens.
    calculator();
});

function calculator() {
    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);
    const heightInMeters = height / 100;

    const bmi = weight / (heightInMeters * heightInMeters);
    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obesity";
    }

    document.getElementById("display-weight").textContent = weight + " kg";
    document.getElementById("display-height").textContent = height + " cm";
    document.getElementById("bmi-result").textContent = bmi.toFixed(2);
    document.getElementById("bmi-category").textContent = category;
}
