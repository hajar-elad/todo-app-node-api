let isRegistration = false;
let token = localStorage.getItem('token');

//Getting the elements on the page
const loginPage = document.querySelector('.login-page');
const signUpPage = document.querySelector('.sign-up-page');
const todosPage = document.querySelector('.todos-dashboard-page');
const username = document.querySelector('.username');
const password = document.querySelector('.password');
const RUsername = document.querySelector('.registration-username');
const RPassword = document.querySelector('.registration-password');
const loginBtn = document.querySelector('.login-btn');
const signUpLink = document.querySelector('.sign-up-link');
const todosDashboardPage = document.querySelector('.todos-dashboard-page')
const todosDashboard = document.querySelector('.todos-list');
const newTodoInput = document.querySelector('.new-todo');
const addTodoBtn = document.querySelector('.add-todo-btn');
const deleteBtn = document.querySelector('.delete-todo-btn');
const errMsgBox = document.querySelector('.err-msg-box');

// switch to sign-up page
function displaySignUpPage() {
    isRegistration = true;
    signUpPage.style.display = 'block';
    loginPage.style.display = 'none';
};

function displayTodosPage(){
    signUpPage.style.display = 'none';
    loginPage.style.display = 'none';
    todosDashboardPage.style.display = 'flex';
}

function displayLoginPage(){
    signUpPage.style.display = 'none';
    loginPage.style.display = 'block';
    todosDashboardPage.style.display = 'none';
}


const loginUser = async () => {

    let data;

    try {
        if (isRegistration === true) {
            //register new user
            const response = await axios.post('http://localhost:3000/api/auth/register', {
                username: RUsername.value,
                password: RPassword.value
            });

            // Handle successfull req
            data = response.data;
            console.log('Registration successful:', data);
            isRegistration = false;
        }
        else {
            const response = await axios.post('http://localhost:3000/api/auth/login', {
                username: username.value,
                password: password.value
            });

            data = response.data;
            console.log('Login successful:', data);
        }
        if (data.token) {
            token = data.token;
            localStorage.setItem('token', token);
            displayTodosPage();
            getTodos();
        }
    }
    catch (err) {
        console.log(err.message);
        errMsgBox.innerText = err.message;
        errMsgBox.style.display = 'block';
    }

};

const getTodos = async () => {
    const response = await axios.get('http://localhost:3000/api/todos/', {
        headers: { 'Authorization': token }
    });
    const todos = response.data;
    let html = ``;

    todos.forEach((todo) => {
        html += `
            <div class="todo" id="${todo.id}">
                <div class="task">${todo.task}</div>
                <div class="status">complete</div>
                <button class="delete-todo-btn"> - </button>
            </div>`;
    });

    todosDashboard.innerHTML = html;
};

const addTodo = async () => {
    const todo = newTodoInput.value;

    try {
        const response = await axios.post('http://localhost:3000/api/todos/',
            { todo },
            {
                headers: {
                    'Authorization': token,
                    'Content-Type': 'application/json'
                }
            });

        console.log('ok');
    }
    catch (err) {
        console.log(err.message);
        errMsgBox.innerText = err.message;
        errMsgBox.style.display = 'block';
    }

    displayTodosPage();
    getTodos();
};

const deleteTodo = async () => {
    
}