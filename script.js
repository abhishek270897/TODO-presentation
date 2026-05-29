const inputValueElem = document.getElementById("inputValue");
const addBtnElem = document.getElementById("addBtn");
const todolistULElem = document.getElementById("todoListUL");

const todoArr = [];

addBtnElem.addEventListener("click", function () {
    let inputText = inputValueElem.value.trim();
    if (inputValueElem.value.trim() === "") return;

    let todoObj = {
        id: Date.now().toString(),
        text: inputText,
        Completed: false
    }
    todoArr.push(todoObj);
    inputValueElem.value = "";
    renderTask(todoObj);
});

function renderTask(task) {
    let todoLi = document.createElement("li");
    todoLi.setAttribute("id", task.id);
    todoLi.innerHTML =
        ` <p>${task.text}</p>
    <button>DELETE</button>
    `;
    todolistULElem.appendChild(todoLi);
    todoLi.querySelector("button").addEventListener("click", function () {
        todoArr.filter((item) => item.id !== task.id);
        todoLi.remove();
    });
}

