
function updateCounter() {
    var list = document.getElementById("todoliste");
    var tasks = list.getElementsByTagName("li");

    var total = tasks.length;
    var done = 0;

    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].className.indexOf("done") !== -1) {
            done++;
        }
    }

    var inProgress = total - done;

    document.getElementById("counter").innerText =
        "📋 TOTAL: " + total + " | ✅ DONE: " + done + " | ⏳ IN PROGRESS: " + inProgress;
}

var todoarray = []; 
var seletedIndex = -1; 
function getlist() {
  var todoitem = localStorage.getItem("todoliste");
  todoarray = JSON.parse(todoitem) || [];
  displaylist();
}
getlist();

function savelist() {
  var todoitem = localStorage.setItem("todoliste", JSON.stringify(todoarray));
}
function displaylist() {
  var list = (document.getElementById("todoliste").innerHTML = "");
  todoarray.forEach((item, index) => {
    appendtodoitem(item, index);
  });
    updateCounter();
}
function removeitem(index) {
  todoarray.splice(index, 1); 
  displaylist();
  savelist(); 
}
function markasdone(index) {
  todoarray[index].isDone = !todoarray[index].isDone;
  displaylist();
  savelist();
}
function edititem(index) {
  seletedIndex = index;
  document.getElementById("input").value = todoarray[index].text;
  document.getElementById("priority").value = todoarray[index].priority;
  document.getElementById("addinput").innerHTML = "Edit";
  document.getElementById("addinput").classList.add("edit");
}



function searchTasks() {
  let searchValue = document.getElementById("search").value.toLowerCase();
  let list = document.getElementById("todoliste");
  list.innerHTML = "";

  todoarray.forEach((item, index) => {
    if (item.text.toLowerCase().includes(searchValue)) {
      appendtodoitem(item, index);
    }
  });
}

function filterTasks() {
  let filterValue = document.getElementById("filter").value;
  let list = document.getElementById("todoliste");
  list.innerHTML = "";

  todoarray.forEach((item, index) => {
    if (filterValue === "all") {
      appendtodoitem(item, index);
    } else if (filterValue === "done" && item.isDone) {
      appendtodoitem(item, index);
    } else if (filterValue === "notdone" && !item.isDone) {
      appendtodoitem(item, index);
    }
  });
}
function refreshView() {
  let searchValue = document.getElementById("search").value;
  let filterValue = document.getElementById("filter").value;

  if (searchValue) {
    searchTasks();
  } else if (filterValue !== "all") {
    filterTasks();
  } else {
    displaylist();
  }
   updateCounter();
}
displaylist();
refreshView();


function addOrUpdate() {
  var input = document.getElementById("input");
  var addPriority = document.getElementById("priority").value;
  var dueDate = document.getElementById("dueDate").value;

  if (input.value.trim() === "" || dueDate === "") {
    alert("من فضلك أدخل المهمة والتاريخ!");
    return;
  }

  if (seletedIndex > -1) {
    
    todoarray[seletedIndex].text = input.value;
    todoarray[seletedIndex].priority = addPriority;
    todoarray[seletedIndex].dueDate = dueDate;
    seletedIndex = -1;
    document.getElementById("addinput").innerHTML = "Add";
    document.getElementById("addinput").classList.remove("edit");
  } else {
    
    todoarray.push({ 
      text: input.value, 
      isDone: false, 
      priority: addPriority,  
      dueDate: dueDate 
    });
  }

  
  input.value = "";
  document.getElementById("priority").value = "low"; 
  document.getElementById("dueDate").value = "";

  refreshView();
  savelist();
}

function appendtodoitem(item, index) {
  var list = document.getElementById("todoliste");
  var li = document.createElement("li");
  li.setAttribute("class", "todoliste");
  if (item.isDone) {
    li.classList.add("done");
  }

  var priorityClass = "priority-" + item.priority;

  var text = '<span class="todotext">' + item.text +
             '<span class="' + priorityClass + '">' + item.priority + '</span>'+ '<span class="task-date"> (📅 ' + item.dueDate + ')</span>';

  var removebtn = '<i class="fa fa-remove" onclick="removeitem(' + index + ')"></i>';
  var donebtn = '<i class="fa fa-check" onclick="markasdone(' + index + ')"></i>';
  var editbtn = '<i class="fa fa-pencil-square-o" onclick="edititem(' + index + ')"></i>';

  li.innerHTML = text + removebtn + donebtn + editbtn;
  list.appendChild(li);
}



