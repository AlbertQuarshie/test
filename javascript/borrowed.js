// Welcome message (same logic as dashboard)
document.addEventListener("DOMContentLoaded", () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const welcome = document.getElementById('welcome-message');

    if (user && localStorage.getItem('isLoggedIn') === 'true') {
        const username = user.email.split('@')[0];
        welcome.textContent = `Welcome, ${username}`;
    }

    displayBorrowedBooks();
});

// Sidebar toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const icon = document.getElementById('toggle-icon');

    sidebar.classList.toggle('w-64');
    sidebar.classList.toggle('w-20');
    icon.classList.toggle('rotate-180');

    document.querySelectorAll('.sidebar-content')
        .forEach(el => el.classList.toggle('hidden'));
}

// Dark mode
function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
}

// Display borrowed books
function displayBorrowedBooks() {
    const container = document.getElementById("borrowed-container");
    const books = JSON.parse(localStorage.getItem('borrowedBooks')) || [];

    container.innerHTML = "";

    if (books.length === 0) {
        container.innerHTML = `<p class="text-gray-500 col-span-full">You haven't borrowed any books yet.</p>`;
        return;
    }

    books.forEach((book, index) => {
        const card = `
            <div class="bg-white dark:bg-gray-700 p-4 rounded-xl shadow border dark:border-gray-600">
                <img src="${book.cover}" class="w-full h-48 object-cover rounded mb-3">
                <h4 class="font-bold text-sm dark:text-white">${book.title}</h4>
                <p class="text-xs text-gray-500">${book.author}</p>
                <p class="text-xs text-gray-400 mt-1">Borrowed on: ${book.date}</p>

                <button onclick="returnBook(${index})"
                    class="mt-3 w-full py-1 text-xs bg-red-100 text-red-600 rounded hover:bg-red-200">
                    Return
                </button>
            </div>
        `;
        container.insertAdjacentHTML("beforeend", card);
    });
}

// Return book
function returnBook(index) {
    const books = JSON.parse(localStorage.getItem('borrowedBooks')) || [];

    const confirmReturn = confirm("Return this book?");
    if (!confirmReturn) return;

    books.splice(index, 1);
    localStorage.setItem('borrowedBooks', JSON.stringify(books));

    displayBorrowedBooks();
}

// Logout
function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    window.location.href = "index.html";
}