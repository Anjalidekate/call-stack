
let addbtn = document.querySelector("#add-btn");
let form = document.querySelector(".new-call-form");
let cardStack = document.querySelector(".card-stack");

let imgInput = form.querySelector("input[placeholder='Image URL']");
let nameInput = form.querySelector("input[placeholder='Full Name']");
let homeInput = form.querySelector("input[placeholder = 'Home Town']");
let purposeInput = form.querySelector("input[placeholder='Purpose']");

let categoryCheckboxes = form.querySelectorAll('.category input[type="checkbox"]');

let closebtn = form.querySelector(".close-btn");
let createbtn = form.querySelector(".create-btn");

let upBtn = document.querySelector("#up-btn");
let downBtn = document.querySelector("#down-btn");


function createCardHTML(task, index, totalCards) {
    
    const cardClass = index === 0 ? 'card top-card' : 'card back-card';

    
    let dotsHTML = '';

    if (task.category.emergency) dotsHTML += '<span class="dot black"></span>';
    if (task.category.important) dotsHTML += '<span class="dot purple"></span>';
    if (task.category.urgent) dotsHTML += '<span class="dot orange"></span>';
    if (task.category.noRush) dotsHTML += '<span class="dot teal"></span>';

   
    const bookings = Math.floor(Math.random() * 10) + 1; 

   
    const imgSrc = task.img.trim() ? task.img : 'https://via.placeholder.com/150';

    return `
        <div class="${cardClass}" data-index="${index}">
            <div class="profile-pic">
                <img src="${imgSrc}" alt="Profile">
            </div>
            <div class="user-info">
                <h2>${task.name}</h2>
                <p>Home town: <span>${task.home}</span></p>
                <p>Purpose: <span>${task.purpose}</span></p>
                <p>Bookings: <span>${bookings} times</span></p>
            </div>
            <div class="actions">
                <button class="call-btn">Call</button>
                <button class="message-btn">Message</button>
                <button class="delete-btn">Delete</button> </div>
            <div class="status-dots">
                ${dotsHTML}
            </div>
        </div>
    `;
}


function saveToLocalStorage(obj){
    let oldTasks = localStorage.getItem("tasks");
    oldTasks = oldTasks ? JSON.parse(oldTasks) : [];
    
   
    oldTasks.unshift(obj); 
    
    localStorage.setItem("tasks", JSON.stringify(oldTasks));
}

function getTasksFromLocalStorage() {
    let tasks = localStorage.getItem("tasks");
    return tasks ? JSON.parse(tasks) : [];
}


function deleteTask(taskIndex) {
    let allTasks = getTasksFromLocalStorage();
    
   
    const indexToDelete = parseInt(taskIndex, 10);
    
    if (indexToDelete >= 0 && indexToDelete < allTasks.length) {
       
        allTasks.splice(indexToDelete, 1);
        
        
        localStorage.setItem("tasks", JSON.stringify(allTasks));
        
       
        showCards();
    }
}



function showCards(){
    const allTasks = getTasksFromLocalStorage();
    
    
    cardStack.innerHTML = '';
    
    if (allTasks.length === 0) {
       
        cardStack.innerHTML = '<p style="text-align: center; color: #777;">No calls to display. Add one!</p>';
        updateButtonStates(0); 
        return;
    }

    const totalCards = allTasks.length;

    
    for (let i = totalCards - 1; i >= 0; i--) {
        const task = allTasks[i];
        
        const cardHTML = createCardHTML(task, i, totalCards);
        cardStack.insertAdjacentHTML('afterbegin', cardHTML);
    }
    
    updateButtonStates(totalCards);
}



function moveCardDown() {
    const topCard = cardStack.querySelector('.top-card');
    if (!topCard) return;

  
    const allTasks = getTasksFromLocalStorage();
    const topTask = allTasks.shift(); 
    allTasks.push(topTask); 

  
    localStorage.setItem("tasks", JSON.stringify(allTasks));

 
    showCards();
}


function moveCardUp() {
    const topCard = cardStack.querySelector('.top-card');
    if (!topCard) return;


    const allTasks = getTasksFromLocalStorage();
    const lastTask = allTasks.pop(); 
    allTasks.unshift(lastTask); 


    localStorage.setItem("tasks", JSON.stringify(allTasks));

  
    showCards();
}


function updateButtonStates(cardCount) {
    if (cardCount <= 1) {
        upBtn.disabled = true;
        downBtn.disabled = true;
    } else {
        upBtn.disabled = false;
        downBtn.disabled = false;
    }
}



addbtn.addEventListener("click", function(){
    form.style.display = "flex"; 
});


closebtn.addEventListener("click", function(){
    form.style.display = "none";
    form.reset(); 
});


form.addEventListener("submit", function(e){
    e.preventDefault();

 
    const inputs = form.querySelectorAll('input[type="text"]');
    for(let input of inputs){
        if(input.value.trim() === ''){
            alert(`Please fill the '${input.placeholder}' field.`);
            input.focus();
            return;
        }
    }

    let selectedCategories = {};
    let checkedCount = 0;
    
    
    categoryCheckboxes.forEach(box => {
        selectedCategories[box.value] = box.checked;
        if (box.checked) {
            checkedCount++;
        }
    });

    if(checkedCount === 0){
        alert("Please select at least one category.");
        return;
    }
    
    saveToLocalStorage({
        img: imgInput.value,
        name: nameInput.value,
        home: homeInput.value,
        purpose: purposeInput.value,
        category: selectedCategories, 
    });

    
    form.reset();
    form.style.display = "none";
    
   
    showCards();
});


upBtn.addEventListener('click', moveCardUp);
downBtn.addEventListener('click', moveCardDown);


cardStack.addEventListener('click', function(e) {
    
    if (e.target.classList.contains('delete-btn')) {
       
        const cardElement = e.target.closest('.card');
        if (cardElement) {
          
            const taskIndex = cardElement.getAttribute('data-index');
            deleteTask(taskIndex);
        }
    }
});


document.addEventListener('DOMContentLoaded', showCards);