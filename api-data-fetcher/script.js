const API_URL = 'https://jsonplaceholder.typicode.com/users';

const userContainer = document.getElementById('user-container');
const loadingIndicator = document.getElementById('loading-indicator');
const errorMessage = document.getElementById('error-message');
const reloadButton = document.getElementById('reload-button');


async function fetchUsers() {
    
    loadingIndicator.classList.remove('hidden');
    userContainer.classList.add('hidden');
    errorMessage.classList.add('hidden');

    try {
        
        const response = await fetch(API_URL);

        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        
        const users = await response.json();
        
        
        displayUsers(users);

    } catch (error) {
        
        displayError(error);
    } finally {
        
        loadingIndicator.classList.add('hidden');
    }
}

function displayUsers(users) {
    userContainer.innerHTML = ''; 
    userContainer.classList.remove('hidden');

    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'user-card';

        const name = document.createElement('h2');
        name.textContent = user.name;

        const email = document.createElement('p');
        email.innerHTML = `<span class="label">Email:</span> ${user.email}`;

        const address = document.createElement('p');
        const userAddress = `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`;
        address.innerHTML = `<span class="label">Address:</span> ${userAddress}`;

        card.appendChild(name);
        card.appendChild(email);
        card.appendChild(address);

        userContainer.appendChild(card);
    });
}

function displayError(error) {
    userContainer.classList.add('hidden');
    errorMessage.classList.remove('hidden');
    errorMessage.textContent = `Failed to fetch user data. Please check your connection and try again. Error: ${error.message}`;
    console.error('Fetch error:', error); 
}

reloadButton.addEventListener('click', fetchUsers);


fetchUsers();
