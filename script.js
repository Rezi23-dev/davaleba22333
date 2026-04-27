function addTask() {
  let addInput = document.getElementById("input-box");
  let container = document.getElementById("list-container");
  console.log(addInput.value);
  container.innerHTML += `
    <li>${addInput.value}</li>

    `;
    addInput.value = ""
}


function main() {}
