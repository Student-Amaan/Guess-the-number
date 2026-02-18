(function () {
  let inputValue = document.querySelector("#input");
  let formEl = document.querySelector("form");
  let result = document.querySelector(".result");
  let allGasses = document.querySelector(".all-gasses");

  let submitBtn = document.querySelector("#submit-btn");
  let newGameBtn = document.querySelector("#new-game");

  let allGassesArray = [];

  let randomValue = Math.round(Math.random() * 100);
  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const userInput = parseInt(inputValue.value);
    if (userInput < randomValue) {
      result.innerText = "Too low";
    } else if (userInput > randomValue) {
      result.innerText = "Too high";
    } else {
      result.innerText = "You got it!! congrats";
      newGameBtn.disabled = false;
      submitBtn.disabled = true;
    }

    allGassesArray.push(userInput);
    allGasses.innerText = "Your Gasses:" + allGassesArray.join(`,`);

    inputValue.value = "";
  });

  newGameBtn.addEventListener("click", () => {
    result.innerText = "";
    allGasses.innerText = "";
    newGameBtn.disabled = true;
    submitBtn.disabled = false;
    randomValue = Math.round(Math.random() * 100);
  });
})();
