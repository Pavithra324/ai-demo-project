(function () {
  const countEl = document.getElementById("count");
  const btnDec = document.getElementById("decrement");
  const btnInc = document.getElementById("increment");

  let count = 0;

  function render() {
    countEl.textContent = String(count);
  }

  btnDec.addEventListener("click", function () {
    count -= 1;
    render();
  });

  btnInc.addEventListener("click", function () {
    count += 1;
    render();
  });

  render();
})();
