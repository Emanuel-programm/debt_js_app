
// First Debtors
const debtorBtn = document.getElementById("debtorBtn");
const modal = document.getElementById("debtorModal");
const closeBtn = modal.querySelector(".close");
const debtorTableBody = modal.querySelector("tbody");

// Show modal and populate table
debtorBtn.addEventListener("click", () => {
  populateDebtorTable(); // <-- load data from localStorage
  modal.classList.remove("hidden");
});

// Close modal on close button
closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// Close modal when clicking outside content
window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

// Close modal with ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    modal.classList.add("hidden");
  }
});








// Second New debt
const newDebtBtn = document.getElementById("newDebtBtn");
const formModal = document.getElementById("newDebtModal");
const closeForm = document.querySelector(".close-form");

newDebtBtn.addEventListener('click',function(){
formModal.classList.remove('hidden');
});
closeForm.addEventListener('click',()=>{
formModal.classList.add('hidden');
})

window.addEventListener('click',(event)=>{
if(event.target===formModal){
    formModal.classList.add('hidden');
}
});

document.addEventListener('keydown',function(e){
    console.log(e.key);
if(e.key==='Escape' && !formModal.classList.contains('hidden'))
 formModal.classList.add('hidden');
});


// FORM VALIDATION
const newdeptForm = document.querySelector('#newdept_form');

newdeptForm.addEventListener('submit', function(event){
    event.preventDefault();
    if(validateDept()){
    saveToLocalStorage();
    alert("Data Saved Successfully");
       
    newdeptForm.reset();
     document.querySelectorAll('input, select').forEach(el => {
        el.classList.remove('valid', 'invalid');
    });

    }
   
    
});

let validateDept = () => {
    // checkFullName();
    // checkID();
    // checkLocation();
    // checkEmail();
    // checkPhone();
    // checkDebt();
    // checkType();
    // checkCurrency();
    // checkDate();
    return(checkFullName() & checkID() & checkLocation() & checkEmail() & checkPhone() & checkDebt() &  checkDebt() &  checkType() & checkCurrency() & checkDate());
};

// --- Full Name Validation ---
let checkFullName = () => {
    let inputEl = document.querySelector('#fullname');
    let inputElFeedback = document.querySelector('#fullname_feedback');
    let regExp = /^[a-zA-Z ]{4,30}$/; // Only letters, 4-30 chars

    if(regExp.test(inputEl.value.trim())){
         makeValid(inputEl, inputElFeedback);
         return true;
    } else {
        makeInvalid(inputEl, inputElFeedback);
        return false;
    }
};

// --- ID Number Validation ---
let checkID = () => {
    let inputEl = document.querySelector('#id_no');
    let inputElFeedback = document.querySelector('#id_no_feedback');
    let regExp = /^[A-Za-z0-9]{4,15}$/; // Alphanumeric 4-15 chars

    if(regExp.test(inputEl.value.trim())){
        makeValid(inputEl, inputElFeedback);
        return true;
    } else {
        makeInvalid(inputEl, inputElFeedback);
        return false;
    }
};

// --- Location Validation ---
let checkLocation = () => {
    let inputEl = document.querySelector('#location');
    let inputElFeedback = document.querySelector('#location_feedback');
    let regExp = /^[a-zA-Z0-9\s,.-]{2,50}$/;

    if(regExp.test(inputEl.value.trim())){
        makeValid(inputEl, inputElFeedback);
        return true;
    } else {
        makeInvalid(inputEl, inputElFeedback);
        return false;
    }
};

// --- Email Validation ---
let checkEmail = () => {
    let inputEl = document.querySelector('#email');
    let inputElFeedback = document.querySelector('#email_feedback');
    let regExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(regExp.test(inputEl.value.trim())){
        makeValid(inputEl, inputElFeedback);
        return true;
    } else {
        makeInvalid(inputEl, inputElFeedback);
        return false;
    }
};

// --- Phone Validation ---
let checkPhone = () => {
    let inputEl = document.querySelector('#phonenumber');
    let inputElFeedback = document.querySelector('#phonenumber_feedback');
    let regExp = /^[0-9]{7,15}$/; // Only digits, 7-15 chars

    if(regExp.test(inputEl.value.trim())){
        makeValid(inputEl, inputElFeedback);
        return true;
    } else {
        makeInvalid(inputEl, inputElFeedback);
        return false;
    }
};

// --- Debt Validation ---
let checkDebt = () => {
    let inputEl = document.querySelector('#debt');
    let inputElFeedback = document.querySelector('#debt_feedback');
    let regExp = /^[0-9]+(\.[0-9]{1,2})?$/; // number with optional decimal

    if(regExp.test(inputEl.value.trim()) && parseFloat(inputEl.value) > 0){
        makeValid(inputEl, inputElFeedback);
        return true;
    } else {
        makeInvalid(inputEl, inputElFeedback);
        return false;
    }
};

// --- Type Dropdown ---
let checkType = () => {
    let inputEl = document.querySelector('#type_options');
    let inputElFeedback = document.querySelector('#type_feedback');

    if(inputEl.value !== ""){
        makeValid(inputEl, inputElFeedback);
        return true;
    } else {
        makeInvalid(inputEl, inputElFeedback);
        return false;
    }
};

// --- Currency Dropdown ---
let checkCurrency = () => {
    let inputEl = document.querySelector('#currency_options');
    let inputElFeedback = document.querySelector('#currency_feedback');

    if(inputEl.value !== ""){
        makeValid(inputEl, inputElFeedback);
        return true;
    } else {
        makeInvalid(inputEl, inputElFeedback);
        return false;
    }
};

// --- Date Validation ---
let checkDate = () => {
    let inputEl = document.querySelector('#date');
    let inputElFeedback = document.querySelector('#date_feedback');

    if(inputEl.value !== ""){
        makeValid(inputEl, inputElFeedback);
        return true;
    } else {
        makeInvalid(inputEl, inputElFeedback);
        return false;
    }
};

// --- Utility Functions ---
let makeValid = (inputEl, inputElFeedback) => {
    inputEl.classList.add('valid');
    inputEl.classList.remove('invalid');
    inputElFeedback.classList.add('text-success');
    inputElFeedback.classList.remove('text-danger');
    inputElFeedback.innerText = "You are set ";
};

let makeInvalid = (inputEl, inputElFeedback) => {
    inputEl.classList.add('invalid');
    inputEl.classList.remove('valid');
    inputElFeedback.classList.add('text-danger');
    inputElFeedback.classList.remove('text-success');
    inputElFeedback.innerText = `Please enter a valid ${inputEl.placeholder}`;
};







// Real time validation whenever user is inputing
document.querySelector('#fullname').addEventListener('input', checkFullName);
document.querySelector('#id_no').addEventListener('input', checkID);
document.querySelector('#location').addEventListener('input', checkLocation);
document.querySelector('#email').addEventListener('input', checkEmail);
document.querySelector('#phonenumber').addEventListener('input', checkPhone);
document.querySelector('#debt').addEventListener('input', checkDebt);
document.querySelector('#type_options').addEventListener('change', checkType);
document.querySelector('#currency_options').addEventListener('change', checkCurrency);
document.querySelector('#date').addEventListener('change', checkDate);




// ------------------- SAVE TO LOCAL STORAGE (Multiple Records) -------------------
let saveToLocalStorage = () => {
    const formData = {
        fullname: document.querySelector('#fullname').value.trim(),
        id_no: document.querySelector('#id_no').value.trim(),
        location: document.querySelector('#location').value.trim(),
        email: document.querySelector('#email').value.trim(),
        phonenumber: document.querySelector('#phonenumber').value.trim(),
        debt: parseFloat(document.querySelector('#debt').value.trim()),
        type: document.querySelector('#type_options').value,
        currency: document.querySelector('#currency_options').value,
        date: document.querySelector('#date').value,
        payed: 0,  // initial value
        owing: parseFloat(document.querySelector('#debt').value.trim()),
        progress: "0%" // initial
    };




    // Get existing debts or create empty array
    let debts = JSON.parse(localStorage.getItem('debts')) || [];

    // Add new debt
    debts.push(formData);

    // Save back to localStorage
    localStorage.setItem('debts', JSON.stringify(debts));
};


// ------------------- Populate Table -------------------
function populateDebtorTable() {
  debtorTableBody.innerHTML = ""; // Clear old rows

  let debts = JSON.parse(localStorage.getItem('debts')) || [];

  debts.forEach((debt, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><i style="color: red;" class="fa-solid fa-user"></i></td>
      <td>${debt.fullname}</td>
      <td>${debt.type}</td>
      <td>${debt.debt.toFixed(2)}</td>
      <td>${debt.payed.toFixed(2)}</td>
      <td>${debt.owing.toFixed(2)}</td>
      <td>${debt.currency}</td>
      <td>${debt.date}</td>
      <td>-</td> <!-- Payback date placeholder -->
      <td>${debt.progress}</td>
      <td><i class="fa-solid fa-edit edit-debt" data-index="${index}"></i></td>
      <td><i style="color: red" class="fa-solid fa-trash delete-debt" data-index="${index}"></i></td>
    `;
    debtorTableBody.appendChild(row);
  });

  attachDeleteEvents();
//   attachEditEvents();
}
// Delete functionality
let attachDeleteEvents = () => {
    const deleteButtons = document.querySelectorAll('.delete-debt');

    deleteButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            let index = e.target.getAttribute('data-index');
            deleteDebt(index);
        });
    });
};

let deleteDebt = (index) => {
    let debts = JSON.parse(localStorage.getItem('debts')) || [];
    debts.splice(index, 1); // Remove the debt at the given index
    localStorage.setItem('debts', JSON.stringify(debts));
    populateDebtorTable(); // Refresh table
    alert("Debt record deleted successfully!");
};








// setting modal
const settingBtn = document.getElementById("settingBtn");
const modal_setting = document.getElementById("modal_setting");
const close_seting = document.querySelector(".close_seting");

settingBtn.addEventListener('click',function(){
    console.log("clicked");
modal_setting.classList.remove('hidden');
});
close_seting.addEventListener('click',()=>{
modal_setting.classList.add('hidden');
})

window.addEventListener('click',(event)=>{
if(event.target===modal_setting){
    modal_setting.classList.add('hidden');
}
});

document.addEventListener('keydown',function(e){
    // console.log(e.key);
if(e.key==='Escape' && !modal_setting.classList.contains('hidden'))
 modal_setting.classList.add('hidden');
});





