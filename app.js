
function fd() {
    let a = prompt('Send Feedback','Good')
    alert("Thank you for send this feedback "+"👉👉 " +" "+ a +" ")
}

function saveData() {
      for (let j = 1; j <= 11; j++) {
        let value = document.getElementById("i" + j).value;
        localStorage.setItem("input" + j, value);
      }
      alert("Your Detail is saved and Your portfolio is ready");
    }



 window.onload = function() {
      for (let j = 1; j <= 11; j++) {
        let data = localStorage.getItem("input" + j);
        document.getElementById("out" + j).innerText = data ? data : "(You are didn't Fill this  Input)";
      }
    }





























