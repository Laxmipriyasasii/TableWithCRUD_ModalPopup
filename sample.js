const storedData = localStorage.getItem('customer_data');
const customer_data = storedData ? JSON.parse(storedData) : [
  { id: "1", Fname: "Laxmi", lname: "Priya", age: "21" },
  { id: "2", Fname: "Iniya", lname: "Ram", age: "3" },
  { id: "3", Fname: "Meena", lname: "Das", age: "35" },
  { id: "4", Fname: "Ravi", lname: "Varma", age: "41" },
  { id: "5", Fname: "Arun", lname: "Kumar", age: "28" }
];
// localStorage.setItem('customer_data', JSON.stringify(customer_data));
function delete_customer(id){
  if(confirm(`Are you sure you want to delete customer with ID ${id}?`)){
    const row = document.querySelector(`button[data-id='${id}']`).closest('tr');
   row.style.display='none';
     console.log("deleted:",id);
     const filtered_data=customer_data.filter(items =>items.id!=id);
     
     console.log(filtered_data)
    
     localStorage.setItem('customer_data', JSON.stringify(filtered_data));
     console.log(filtered_data) 
  }
   
}
 function filterTable() {
  const input = document.getElementById("searchInput");
  const filter = input.value.toLowerCase();
  const table = document.getElementById("myTable");
  const tr = table.getElementsByTagName("tr");

  for (let i = 1; i < tr.length; i++) { 
    let rowText = tr[i].textContent.toLowerCase();
    if (rowText.indexOf(filter) > -1) {
      tr[i].style.display = "";
    } else {
      tr[i].style.display = "none";
    }
  }
}
function edit_customer(id){
  
  document.getElementById("submitBtn").innerText="Update";
  const modal = document.getElementById("mymodal");
  const url = new URL(window.location);
  url.searchParams.set('id', id);
  window.history.pushState({}, '', url);

  modal.style.display = "block";
  const user=customer_data.find(item => item.id === id.toString());
  console.log(user);
  document.getElementById("fname").value = user.Fname;
document.getElementById("lname").value = user.lname;
document.getElementById("age").value = user.age;
}
function add_customer(id){
 
  const modal = document.getElementById("mymodal");

  modal.style.display = "block";
  


}
function remove_modal(){
  const modal = document.getElementById("mymodal");

  modal.style.display = "none";
}
function readFormData() {
     const formData = {};
       formData["Fname"] = document.getElementById('fname').value.trim();
       formData["lname"] = document.getElementById('lname').value.trim();
       formData["age"] = document.getElementById('age').value.trim();
      return formData;
   }
function onFormSubmit(event) {
  event.preventDefault();
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id');
  const newEntry = readFormData();
  let customer_data = JSON.parse(localStorage.getItem('customer_data') ) || [] ;

  if (id) {
     const index = parseInt(id) - 1;
     console.log(index);
     if (index >= 0 && index < customer_data.length) {
     
      newEntry.id=id;
      customer_data[index] = newEntry;
    } 
  } else {
    newEntry.id = (customer_data.length + 2).toString();
    customer_data.push(newEntry);
  }

  

  localStorage.setItem('customer_data', JSON.stringify(customer_data));
  localStorage.removeItem('edit_customer');
  window.location.href = 'sample.html';
}
function sortTableByFirstName() {
  const table = document.getElementById("myTable");
  const tbody = table.tBodies[0];
  const rows = Array.from(tbody.rows);

  rows.sort((a, b) => {
    const nameA = a.cells[1].textContent.toLowerCase();
    const nameB = b.cells[1].textContent.toLowerCase();
    if (nameA < nameB) return -1;
    if (nameA > nameB) return 1;
    return 0;
    
  });
  tbody.innerHTML = ""; 
  rows.forEach(row => tbody.appendChild(row));
}
function sortTableByage() {
  const table = document.getElementById("myTable");
  const tbody = table.tBodies[0];
  const rows = Array.from(tbody.rows);

  rows.sort((a, b) => {
    const ageA = parseInt(a.cells[3].textContent);
    const ageB = parseInt(b.cells[3].textContent);
    return ageA - ageB; 
  });

  
  tbody.innerHTML = ""; 
  rows.forEach(row => tbody.appendChild(row));
}
function sortTableByLastName() {
  const table = document.getElementById("myTable");
  const tbody = table.tBodies[0];
  const rows = Array.from(tbody.rows);

  rows.sort((a, b) => {
    const nameA = a.cells[2].textContent.toLowerCase(); 
    const nameB = b.cells[2].textContent.toLowerCase();
    if (nameA < nameB) return -1;
    if (nameA > nameB) return 1;
    return 0;
  });

  tbody.innerHTML = "";
  rows.forEach(row => tbody.appendChild(row));
}

const row = document.querySelector('#customer-body');
const table = () => {

    customer_data.forEach((data) => {
        const tr = document.createElement('tr');
        tr.classList.add('table-row')
        tr.innerHTML = `
                <td>${data.id}</td>
                <td>${data.Fname}</td>
                <td>${data.lname}</td>
                <td>${data.age}</td>
                <td>${data.Fname} ${data.lname}</td>
                <td>  
                <button class="edit icons" type="button">
                        <span class="material-symbols-outlined" data-id="${data.id}" onClick="edit_customer(${data.id})">
                        edit</span>
  </button>
  
  <button class="delete" type="button" data-id="${data.id}" onClick="delete_customer(${data.id})">
    <span class="material-symbols-outlined">delete</span>
  </button></td>
        `
        row.appendChild(tr)
    }) 
}
table();