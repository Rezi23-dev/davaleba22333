function addTask(addInput) {
  let container = document.getElementById("list-container");
  container.innerHTML += `
 <li class="list">
      <span>${addInput.value}</span>
      <div class="buttons">
        <button>Edit</button>
        <button onclick="removeList(this)">Remove</button>
      </div>
    </li>
  `
  addInput.value = "";
  ;
}

function removeList(btn) {
  btn.parentElement.parentElement.remove()
}

function main() {
  let addInput = document.getElementById("input-box");
  let addBtn = document.getElementById("add-btn");

  
  addInput.addEventListener('keydown', (event) => {
    
    if(event.key == "Enter" && addInput.value) {
      addTask(addInput)
    }
  })


  addBtn.addEventListener("click", () => {
    if(addInput.value) {
      addTask(addInput)
    }
  })




  
}

main()
