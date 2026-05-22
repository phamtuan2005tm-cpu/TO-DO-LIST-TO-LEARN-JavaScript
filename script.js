
const allContainers = document.querySelectorAll('.container');

allContainers.forEach(function (box) {
    
    const taskInput   = box.querySelector('.task-input');
    const addBtn      = box.querySelector('.add-btn');
    const taskList    = box.querySelector('.task-list');
    const taskCounter = box.querySelector('.task-counter');
    
    let count = 0;
    let listTasks = [];
    const storageKey = 'toDoList_' + box.classList[1];

    function saveToTaskList () {
        const stringList = JSON.stringify(listTasks);
        localStorage.setItem(storageKey, stringList); 
    }

    function updateCounter() {
        taskCounter.innerText = count;
    }

    const dataTrongKet = localStorage.getItem(storageKey);
    if (dataTrongKet) {
        listTasks = JSON.parse(dataTrongKet);
        
        listTasks.forEach(function (taskText) {
            const newLi = document.createElement('li');
            newLi.classList.add('todo-item');
            newLi.innerHTML = `
                <span>${taskText}</span>
                <button class="delete-btn"><i class="fa-solid fa-delete-left"></i></button>
            `;
            taskList.appendChild(newLi);
            count++; 
        });
        updateCounter();
    }

    addBtn.addEventListener('click', function () {
        const taskData = taskInput.value.trim();
        if (taskData === "") {
            alert('Còn thiếu thông tin');
            return;
        }

        const newLi = document.createElement('li');
        newLi.classList.add('todo-item');
        newLi.innerHTML = `
            <span>${taskData}</span>
            <button class="delete-btn"><i class="fa-solid fa-delete-left"></i></button>
        `;
        taskList.appendChild(newLi);
        
        listTasks.push(taskData); // Nhét chữ mới vào mảng dữ liệu
        saveToTaskList();

        count++;
        updateCounter();

        taskInput.value = "";

    });

    taskList.addEventListener('click', function (event) {
        if (event.target.closest('.delete-btn')) {
            const itemCanXoa = event.target.closest('.todo-item');
            const textHienTai = itemCanXoa.querySelector('span').innerText;
            itemCanXoa.remove();
            listTasks = listTasks.filter(function(task) {
        return task !== textHienTai;
        });
            count--;
            updateCounter();
        }
    });
});