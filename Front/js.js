const button = document.getElementById('show-btn');
const container = document.getElementById('users-container');

async function fetchUsers() {
    try {
        button.disabled = true;
        button.textContent = "იტვირთება...";

        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        const users = await response.json();

        container.innerHTML = '';

        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'user-card';
            
            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Company:</strong> ${user.company.name}</p>
            `;
            
            container.appendChild(card);
        });

        button.style.display = 'none';

    } catch (error) {
        console.error("შეცდომა მონაცემების წამოღებისას:", error);
        container.innerHTML = '<p style="color: red;">დაფიქსირდა შეცდომა მონაცემების ჩატვირთვისას.</p>';
        
        button.disabled = false;
        button.textContent = "ჩვენება";
    }
}

button.addEventListener('click', fetchUsers);