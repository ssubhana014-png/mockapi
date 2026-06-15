// Mock Database Array
let users = JSON.parse(localStorage.getItem("users")) || [];

// Save Data
function saveData() {
    localStorage.setItem("users", JSON.stringify(users));

    console.log("data.json (mock)");
    console.log(JSON.stringify(users, null, 2));
}

// POST
function postData() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
        console.log("POST FAILED: Enter name and email");
        return;
    }

    const user = {
        id: Date.now(),
        name,
        email
    };

    users.push(user);

    saveData();

    console.log("POST SUCCESS");
    console.log(user);

    getData();
    clearInputs();
}

// GET
function getData() {
    console.log("GET REQUEST");
    console.log(users);

    const list = document.getElementById("userList");

    list.innerHTML = "";

    users.forEach(user => {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>ID:</strong> ${user.id}<br>
            <strong>Name:</strong> ${user.name}<br>
            <strong>Email:</strong> ${user.email}
        `;

        list.appendChild(li);
    });
}

// PUT (updates first record)
function putData() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (users.length === 0) {
        console.log("PUT FAILED: No records found");
        return;
    }

    users[0].name = name;
    users[0].email = email;

    saveData();

    console.log("PUT SUCCESS");
    console.log(users[0]);

    getData();
    clearInputs();
}

// DELETE (deletes first record)
function deleteData() {
    if (users.length === 0) {
        console.log("DELETE FAILED: No records found");
        return;
    }

    const deletedUser = users.shift();

    saveData();

    console.log("DELETE SUCCESS");
    console.log(deletedUser);

    getData();
}

// Clear Inputs
function clearInputs() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}

// Load Existing Data
getData();