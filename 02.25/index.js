let tasks = [
   { id: 1, text: 'Купить хлеб', completed: false }
];

let inputField = document.getElementById('newTask');
let addButton = document.getElementById('addBtn');
let listContainer = document.getElementById('todoList');
let totalSpan = document.getElementById('totalTasks');
let doneSpan = document.getElementById('doneTasks');


function countTasks() {
    let total = tasks.length;
    let done = 0;
    
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed === true) {
            done = done + 1;
        }
    }
    
    totalSpan.innerHTML = 'Всего: ' + total;
    doneSpan.innerHTML = 'Готово: ' + done;
}


function showList() {

    listContainer.innerHTML = '';
    

    for (let i = 0; i < tasks.length; i++) {
        let task = tasks[i];
        

        let li = document.createElement('li');
        

        let textSpan = document.createElement('span');
        textSpan.className = 'task-text';
        textSpan.innerHTML = task.text;
        

        if (task.completed === true) {
            textSpan.classList.add('task-done');
        }
        
        let doneBtn = document.createElement('button');
        doneBtn.innerHTML = '✓';
        doneBtn.className = 'task-btn complete-btn';
        

        doneBtn.onclick = function() {
            if (task.completed === true) {
                task.completed = false;
            } else {
                task.completed = true;
            }
            showList();
        };
        

        let delBtn = document.createElement('button');
        delBtn.innerHTML = '✗';
        delBtn.className = 'task-btn delete-btn';

        delBtn.onclick = function() {
            let newTasks = [];
            for (let j = 0; j < tasks.length; j++) {
                if (tasks[j].id !== task.id) {
                    newTasks.push(tasks[j]);
                }
            }
            tasks = newTasks;
            showList();
        };
        
        li.appendChild(textSpan);
        li.appendChild(doneBtn);
        li.appendChild(delBtn);
        
        listContainer.appendChild(li);
    }
    
 
    countTasks();
}


addButton.onclick = function() {
    let taskText = inputField.value;
    
   
    if (taskText !== '') {
        
        let maxId = 0;
        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id > maxId) {
                maxId = tasks[i].id;
            }
        }
        
        
        let newTask = {
            id: maxId + 1,
            text: taskText,
            completed: false
        };
        
        tasks.push(newTask);
        
       
        inputField.value = '';
        
      
        showList();
    } else {
        alert('Напиши задачу!');
    }
};

inputField.onkeypress = function(event) {
    if (event.key === 'Enter') {
        addButton.onclick();
    }
};

showList();