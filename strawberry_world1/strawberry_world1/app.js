document.addEventListener("DOMContentLoaded", function () {
  const startCooking = document.getElementById("start-cooking");

  if (startCooking) {
    const steps = document.querySelectorAll(".recipe-page ol:not(#ingredient-list) li");
    let currentStep = 0;
    const stepBox = document.getElementById("cooking-step");
    const counter = document.getElementById("step-counter");
    const previousButton = document.getElementById("previous-step");
    const nextButton = document.getElementById("next-step");

    function showStep() {
      stepBox.textContent = steps[currentStep].textContent;
      counter.textContent = "Step " + (currentStep + 1) + " of " + steps.length;
    }

    startCooking.addEventListener("click", function () {
      currentStep = 0;
      showStep();
    });

    previousButton.addEventListener("click", function () {
      if (currentStep > 0) {
        currentStep--;
        showStep();
      }
    });

    nextButton.addEventListener("click", function () {
      if (currentStep < steps.length - 1) {
        currentStep++;
        showStep();
      } else {
        stepBox.textContent = "You did it! Your strawberry recipe is ready. 🍓";
        counter.textContent = "Finished!";
      }
    });
  }
});
