let Tasks = JSON.parse(localStorage.getItem("Tasks")) || [
    { TaskName: "Array", TaskDesc: "Array is a non primitive datatype", Taskstatus: false },
    { TaskName: "Object", TaskDesc: "Object is a non primitive datatype", Taskstatus: true },
    { TaskName: "Dom", TaskDesc: "Document object model", Taskstatus: true }
];

if (!JSON.parse(localStorage.getItem("Tasks"))) {
    localStorage.setItem("Tasks", JSON.stringify(Tasks));
}

let tableBody = document.querySelector('tbody');

let displayTasks = (status = "all") => {
    tableBody.innerHTML = "";

    Tasks.forEach((el, index) => {
        if (
            status === "all" ||
            (status === "Completed" && el.Taskstatus) ||
            (status === "Waiting" && !el.Taskstatus)
        )
            tableBody.innerHTML += `
            <tr>
                    <th scope="col">${index + 1}</th>
                    <th scope="col">${el.TaskName}</th>
                    <th scope="col">${el.TaskDesc}</th>
                    <th scope="col" class = "${el.Taskstatus === true ? 'text-success' : 'text-danger'}">${el.Taskstatus === true ? 'completed' : 'Waiting'}</th>
                    <td class="d-flex gap-2">
                        <button class="btn btn-danger" type="submit" title="delete task" class="deleteBtn" onclick = "deleteTask(${index})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path fill="currentColor"
                                    d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z" />
                            </svg>
                        </button>
                        <button class="btn btn-warning" type="submit" title="Edit task">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="updateBtn" onclick = "updateTask(${index})">
                                <path fill="currentColor"
                                    d="M18.925 3.137a3.027 3.027 0 0 0-4.283.001l-9.507 9.52a3.03 3.03 0 0 0-.885 2.139V18c0 .414.336.75.75.75h3.223c.803 0 1.573-.32 2.14-.887l9.5-9.506a3.03 3.03 0 0 0 0-4.28zM4 20.25a.75.75 0 0 0 0 1.5h16a.75.75 0 0 0 0-1.5z" />
                            </svg>
                        </button>
                    </td>
                </tr>
        `;
    })
}
displayTasks();

let taskNameInput = document.querySelector('#taskName');
let taskDescInput = document.querySelector('#taskDesc');
let addTaskbtn = document.querySelector('#addTask');

let isUpdate = false;
let currentIndex;

let addTask = () => {

    if (
        taskNameInput.value.trim() === "" ||
        taskDescInput.value.trim() === ""
    ) {

        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "The inputs is Empty",
            footer: "<a href=\"#\">Why do I have this issue?</a>"
        });
        return;
    }

    let newTask = {

        TaskName: taskNameInput.value,

        TaskDesc: taskDescInput.value,

        Taskstatus: false

    };

    if (isUpdate) {

        newTask.Taskstatus = Tasks[currentIndex].Taskstatus;
        if (taskNameInput.value.trim() === Tasks[currentIndex].TaskName && taskDescInput.value.trim() === Tasks[currentIndex].TaskDesc) {
            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to update this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, update it!"
            }).then((result) => {
                if (result.isConfirmed) Swal.fire({
                    title: "updated!",
                    text: "Your task has been update.",
                    icon: "success"
                });
            });
        } else {
            Tasks[currentIndex] = newTask;

            isUpdate = false;

            addTaskbtn.innerText = "Add Task";

            addTaskbtn.style.backgroundColor = "";

            addTaskbtn.style.color = "";
            Swal.fire({
                title: "Updated successfully",
                text: "Your task has been updated.",
                icon: "success",
                confirmButtonText: "OK"
            });
        }


    } else {

        Tasks.push(newTask);
        Swal.fire({
            title: "Add Task successfully",
            text: "Your task has been Added.",
            icon: "success",
            confirmButtonText: "OK"
        });

    }
    taskNameInput.value = "";
    taskDescInput.value = "";

    localStorage.setItem("Tasks", JSON.stringify(Tasks));
    displayTasks();
};

let deleteTask = (index) => {
    Tasks.splice(index, 1);
    localStorage.setItem("Tasks", JSON.stringify(Tasks));
    displayTasks();
}


let updateTask = (index) => {

    taskNameInput.value = Tasks[index].TaskName;

    taskDescInput.value = Tasks[index].TaskDesc;

    currentIndex = index;

    isUpdate = true;

    addTaskbtn.innerText = "Update Task";

    addTaskbtn.style.backgroundColor = "yellow";

    addTaskbtn.style.border = "none";

    addTaskbtn.style.color = "black";

};
