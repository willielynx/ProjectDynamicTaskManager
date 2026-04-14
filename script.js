let myTasks = []

const inputField = document.getElementById("inputBox")
const addButton = document.getElementById("addBtn")
const delButton = document.getElementById("deleteBtn")
const clearButton = document.getElementById("clearBtn")
const listArea = document.getElementById("taskList")


addButton.addEventListener("click", function() {

    let newValue = inputField.value

    if (newValue !== "") {

        myTasks.push(newValue)

        inputField.value = ""
    
        console.log("Task Added!")
        console.clear()
        for (let i = 0; i < myTasks.length; i++) {
            let taskNumber = i + 1
            console.log(`${taskNumber}. ${myTasks[i]}`)
        }
        // for (let task of myTasks) {
        //     console.log(task)
        // }
    }
    
    renderTasks()
})

delButton.addEventListener("click", function() {

    let delValue = inputField.value.trim()

    let updatedList = []

    if (delValue === "") {
        console.log("Type the name of the task")
        return
    }

    for(let task of myTasks) {
        if (task !== delValue) {
            updatedList.push(task)
        }
    }

    myTasks = updatedList
    inputField.value = ""

            console.clear()
for (let i = 0; i < myTasks.length; i++) {
            let taskNumber = i + 1
            console.log(`${taskNumber}. ${myTasks[i]}`)
        }
    
        renderTasks()
})

clearButton.addEventListener("click", function(){

    while (myTasks.length > 0) {
        myTasks.pop()
    }
    console.clear()
    console.log(myTasks)
})

function renderTasks() {

    taskList.innerHTML = ""

    for (let i = 0; i < myTasks.length; i++) {
        taskList.innerHTML += `<li class="flex items-center p-2 border-b border-slate-100 last:border-none">
                <span class="font-bold text-slate-500 mr-2">${i + 1}.</span>
                <span class="text-slate-700 ">${myTasks[i]}</span>
            </li>`
    }
}