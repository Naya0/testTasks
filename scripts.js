let answerP1 = document.querySelector("#task1-answer");
let answerP2 = document.querySelector("#task2-answer");
let answerP3 = document.querySelector("#task3-answer");

/* Task 1 */

function task1() {
  /* можно сделать параметры регулируемыми и вводить, к примеру, с инпута*/

  let hilltop = 100;
  let turtleSpeed = 50;
  let downPerNight = 30;

  let days = 0;
  let distance = 0;

  while (true) {
    days++;
    distance += turtleSpeed;

    if (distance >= hilltop) {
      break;
    }

    distance -= downPerNight;
  }

  return days;
}
answerP1.textContent = task1();

/* ------- */

/* Task 2 */
function task2(countPeople) {
  return (countPeople * (countPeople - 1)) / 2;
}
answerP2.textContent = task2(10);
/* ------- */

/* Task 3 */
function task3(str) {
  return Array.from(new Set(str.split(","))).join(",");
}

answerP3.textContent = task3("кошка,собака,лошадь,корова,кошка");

const turtle = document.querySelector(".turtle");

turtle.addEventListener("animationend", (e) => {
  if (e.animationName === "turtleUp") {
    turtle.style.animation = "none";
    turtle.style.bottom = "50%";
    turtle.style.left = "20%";
    turtle.style.backgroundPosition = "96% 97%";
  }
});
