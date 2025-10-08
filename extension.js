let myLeads = [];

const inputEl = document.getElementById("input-el");
const inputBtn = document.getElementById("btn-input");
const tabBtn = document.getElementById("btn-tab");
const delBtn = document.getElementById("btn-delete");
const ulEl = document.getElementById("ul-el");

let leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

// render the previously saved leads
if (leadsFromLocalStorage) {
  myLeads = leadsFromLocalStorage;
  render(myLeads);
}
// input button saves input and renders leads
inputBtn.addEventListener("click", function () {
  let inputValue = inputEl.value;

  // If input doesn't start with http or https, add https://
  if (!inputValue.startsWith("http://") && !inputValue.startsWith("https://")) {
    inputValue = "https://" + inputValue;
  }
  myLeads.push(inputValue);
  inputEl.value = "";

  localStorage.setItem("myLeads", JSON.stringify(myLeads));
  render(myLeads);
});
// tab button saves current tab on open window and renders leads (only works in extension form)
tabBtn.addEventListener("click", function () {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    myLeads.push(tabs[0].url);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    render(myLeads);
  });
});
// double click to delete leads and render empty list
delBtn.addEventListener("dblclick", function () {
  localStorage.clear();
  myLeads = [];
  render(myLeads);
});

// only add the last lead if list stays static and could get long
// function renderLead() {
//   ulEl.innerHTML += "<li>" + inputEl.value + "</li>";
// }

function render(leads) {
  //extra variable to not call the DOM in the loop -> saves resources
  let listItems = "";
  for (let i = 0; i < leads.length; i++) {
    listItems += `
        <li>
            <a target='_blank' href='${leads[i]}'>
                ${leads[i]}
            </a>
        </li>`;
  }
  ulEl.innerHTML = listItems;
}

// Greeting the user
const welcomeEl = document.getElementById("welcome-el");
function greetUser(greeting, name) {
  welcomeEl.textContent = `${greeting}, ${name}!`;
}
greetUser("Good day", "valued Guest");
