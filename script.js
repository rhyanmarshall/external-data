const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

async function fetchAndRenderPosts() {
    const postsContainer = document.getElementById('posts-container');
    try {
        const response = await fetch(`${API_BASE_URL}/posts`);
        const posts = await response.json();
        posts.slice(0, 5).forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'p-4 border rounded bg-gray-50';
            postElement.innerHTML = `
                <h3 class='font-bold'>${post.title}</h3>
                <p>${post.body}</p>
            `;
            postsContainer.appendChild(postElement);
        });
    } catch (error) {
        postsContainer.innerHTML = '<p class="text-red-500">Failed to load posts.</p>';
    }
}

async function fetchAndRenderUsers() {
    const usersContainer = document.getElementById('users-container');
    try {
        const response = await fetch(`${API_BASE_URL}/users`);
        const users = await response.json();
        users.forEach(user => {
            const userElement = document.createElement('div');
            userElement.className = 'p-4 border rounded bg-gray-50';
            userElement.innerHTML = `
                <h3 class='font-bold'>${user.name}</h3>
                <p>Email: ${user.email}</p>
                <p>Phone: ${user.phone}</p>
            `;
            usersContainer.appendChild(userElement);
        });
    } catch (error) {
        usersContainer.innerHTML = '<p class="text-red-500">Failed to load users.</p>';
    }
}

fetchAndRenderPosts();
fetchAndRenderUsers();

