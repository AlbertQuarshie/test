// Display welcome message
document.addEventListener("DOMContentLoaded", () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const welcome = document.getElementById('welcome-message');

    if (user && localStorage.getItem('isLoggedIn') === 'true') {
        // Extract the name from email before the '@'
        const username = user.email.split('@')[0];
        welcome.textContent = `Welcome, ${username}`;
    } else {
        welcome.textContent = '';
    }
});
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const icon = document.getElementById('toggle-icon');
    sidebar.classList.toggle('w-64');
    sidebar.classList.toggle('w-20');
    icon.classList.toggle('rotate-180');
    document.querySelectorAll('.sidebar-content').forEach(label => label.classList.toggle('hidden'));
}

function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
}

async function searchBooks(event) {
    if (event) event.preventDefault();
    const query = document.getElementById("search-input").value;
    const container = document.getElementById("book-results");
    if (!query) return;

    container.innerHTML = `<p class="text-gray-500 col-span-full">Searching for "${query}"...</p>`;
    try {
        const response = await fetch(`https://openlibrary.org/search.json?q=${query}`);
        const data = await response.json();
        displayBooks(data.docs);
    } catch (error) {
        container.innerHTML = `<p class="text-red-500 col-span-full">Error fetching books.</p>`;
    }
}

function displayBooks(books) {
    const container = document.getElementById("book-results");
    container.innerHTML = "";
    if (books.length === 0) {
        container.innerHTML = `<p class="text-gray-500 col-span-full">No books found.</p>`;
        return;
    }

    books.slice(0, 12).forEach(book => {
        const title = book.title.replace(/'/g, "\\'");
        const author = book.author_name ? book.author_name[0].replace(/'/g, "\\'") : "Unknown Author";
        const coverUrl = book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : "https://via.placeholder.com/150x225?text=No+Cover";

        const bookCard = `
            <div class="bg-white dark:bg-gray-700 p-4 rounded-xl shadow-sm border dark:border-gray-600 transition">
                <img src="${coverUrl}" alt="${title}" class="w-full h-48 object-cover rounded-md mb-3">
                <h4 class="font-bold text-sm dark:text-white truncate">${title}</h4>
                <p class="text-xs text-gray-500 truncate">${author}</p>
                <button onclick="orderBook('${title}', '${author}', '${coverUrl}')" class="mt-3 w-full py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200">Borrow</button>
            </div>`;
        container.insertAdjacentHTML('beforeend', bookCard);
    });
}

function orderBook(title, author, cover) {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const user = JSON.parse(localStorage.getItem('user'));

    if (!isLoggedIn || !user) {
        alert("You need an account to borrow books. Please login first!");
        window.location.href = "login.html";
        return;
    }

    const confirmBorrow = confirm(`Are you sure you want to borrow "${title}"?`);
    if (!confirmBorrow) return;

    const borrowed = JSON.parse(localStorage.getItem('borrowedBooks')) || [];
    borrowed.push({ title, author, cover, date: new Date().toLocaleDateString() });
    localStorage.setItem('borrowedBooks', JSON.stringify(borrowed));

    alert(`You have successfully borrowed "${title}"!`);
}

function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    window.location.href = "index.html";
}