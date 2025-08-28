document.addEventListener('DOMContentLoaded', () => {
    getAuthors();
    getBooks();
});

const API_BASE_URL = 'api'; 

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalFooter = document.getElementById('modal-footer');

function openModal() {
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
    modalBody.innerHTML = ''; 
    modalFooter.innerHTML = '';
}

window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}


async function getAuthors() {
    try {
        const response = await fetch(`${API_BASE_URL}/authors`);
        const authors = await response.json();
        const tableBody = document.querySelector('#authors-table tbody');
        tableBody.innerHTML = ''; 
        authors.forEach(author => {
            const row = `
                <tr>
                    <td>${author.name}</td>
                    <td>
                        <button class="action-button details-btn" onclick="showAuthorDetails(${author.id})">Details</button>
                        <button class="action-button edit-btn" onclick="showEditAuthorForm(${author.id})">Edit</button>
                        <button class="action-button delete-btn" onclick="showDeleteAuthorConfirm(${author.id})">Delete</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    } catch (error) {
        console.error('Failed to fetch authors:', error);
    }
}

function showAddAuthorForm() {
    modalTitle.innerText = 'Add New Author';
    modalBody.innerHTML = `
        <div class="form-group">
            <label for="author-name">Name</label>
            <input type="text" id="author-name" required>
        </div>
    `;
    modalFooter.innerHTML = `<button onclick="addAuthor()">Save</button>`;
    openModal();
}

async function addAuthor() {
    const name = document.getElementById('author-name').value;
    if (!name) {
        alert('Author name cannot be empty.');
        return;
    }

    try {
        await fetch(`${API_BASE_URL}/authors`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: name })
        });
        closeModal();
        getAuthors(); 
    } catch (error) {
        console.error('Failed to add author:', error);
    }
}

async function showEditAuthorForm(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/authors/${id}`);
        const author = await response.json();
        modalTitle.innerText = 'Edit Author';
        modalBody.innerHTML = `
            <div class="form-group">
                <label for="author-name">Name</label>
                <input type="text" id="author-name" value="${author.name}" required>
            </div>
        `;
        modalFooter.innerHTML = `<button onclick="updateAuthor(${id})">Update</button>`;
        openModal();
    } catch (error) {
        console.error('Failed to fetch author details:', error);
    }
}

async function updateAuthor(id) {
    const name = document.getElementById('author-name').value;
    if (!name) {
        alert('Author name cannot be empty.');
        return;
    }

    try {
        await fetch(`${API_BASE_URL}/authors/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: id, name: name })
        });
        closeModal();
        getAuthors(); 
    } catch (error) {
        console.error('Failed to update author:', error);
    }
}

async function showDeleteAuthorConfirm(id) {
     try {
        const response = await fetch(`${API_BASE_URL}/authors/${id}`);
        const author = await response.json();
        modalTitle.innerText = 'Delete Author';
        modalBody.innerHTML = `<p>Are you sure you want to delete the author "<strong>${author.name}</strong>"? This action cannot be undone.</p>`;
        modalFooter.innerHTML = `<button class="delete-btn" onclick="deleteAuthor(${id})">Confirm Delete</button>`;
        openModal();
    } catch (error) {
        console.error('Failed to fetch author details:', error);
    }
}

async function deleteAuthor(id) {
    try {
        await fetch(`${API_BASE_URL}/authors/${id}`, {
            method: 'DELETE'
        });
        closeModal();
        getAuthors(); 
        getBooks();
    } catch (error) {
        console.error('Failed to delete author:', error);
    }
}

async function showAuthorDetails(id) {
     try {
        const response = await fetch(`${API_BASE_URL}/authors/${id}`);
        const author = await response.json();
        modalTitle.innerText = 'Author Details';
        modalBody.innerHTML = `
            <p><strong>ID:</strong> ${author.id}</p>
            <p><strong>Name:</strong> ${author.name}</p>
        `;
        modalFooter.innerHTML = '';
        openModal();
    } catch (error) {
        console.error('Failed to fetch author details:', error);
    }
}



async function getBooks() {
    try {
        const response = await fetch(`${API_BASE_URL}/books`);
        const books = await response.json();
        const tableBody = document.querySelector('#books-table tbody');
        tableBody.innerHTML = ''; 
        books.forEach(book => {
            const row = `
                <tr>
                    <td>${book.title}</td>
                    <td>${book.author.name}</td>
                    <td>
                        <button class="action-button details-btn" onclick="showBookDetails(${book.id})">Details</button>
                        <button class="action-button edit-btn" onclick="showEditBookForm(${book.id})">Edit</button>
                        <button class="action-button delete-btn" onclick="showDeleteBookConfirm(${book.id})">Delete</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    } catch (error) {
        console.error('Failed to fetch books:', error);
    }
}

async function buildAuthorDropdown(selectedAuthorId = null) {
    const response = await fetch(`${API_BASE_URL}/authors`);
    const authors = await response.json();
    let options = authors.map(author => 
        `<option value="${author.id}" ${author.id === selectedAuthorId ? 'selected' : ''}>
            ${author.name}
        </option>`
    ).join('');
    return `<select id="book-author" required>${options}</select>`;
}

async function showAddBookForm() {
    modalTitle.innerText = 'Add New Book';
    const authorDropdown = await buildAuthorDropdown();
    modalBody.innerHTML = `
        <div class="form-group">
            <label for="book-title">Title</label>
            <input type="text" id="book-title" required>
        </div>
        <div class="form-group">
            <label for="book-description">Description</label>
            <textarea id="book-description" rows="3"></textarea>
        </div>
        <div class="form-group">
            <label for="book-author">Author</label>
            ${authorDropdown}
        </div>
    `;
    modalFooter.innerHTML = `<button onclick="addBook()">Save</button>`;
    openModal();
}

async function addBook() {
    const book = {
        title: document.getElementById('book-title').value,
        description: document.getElementById('book-description').value,
        authorId: parseInt(document.getElementById('book-author').value)
    };

    if (!book.title || !book.authorId) {
        alert('Title and Author are required.');
        return;
    }

    try {
        await fetch(`${API_BASE_URL}/books`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(book)
        });
        closeModal();
        getBooks(); 
    } catch (error) {
        console.error('Failed to add book:', error);
    }
}

async function showEditBookForm(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/books/${id}`);
        const book = await response.json();
        const authorDropdown = await buildAuthorDropdown(book.author.id);
        
        modalTitle.innerText = 'Edit Book';
        modalBody.innerHTML = `
            <div class="form-group">
                <label for="book-title">Title</label>
                <input type="text" id="book-title" value="${book.title}" required>
            </div>
            <div class="form-group">
                <label for="book-description">Description</label>
                <textarea id="book-description" rows="3">${book.description || ''}</textarea>
            </div>
            <div class="form-group">
                <label for="book-author">Author</label>
                ${authorDropdown}
            </div>
        `;
        modalFooter.innerHTML = `<button onclick="updateBook(${id})">Update</button>`;
        openModal();
    } catch (error) {
        console.error('Failed to fetch book details:', error);
    }
}

async function updateBook(id) {
    const bookViewModel = {
        id: id,
        title: document.getElementById('book-title').value,
        description: document.getElementById('book-description').value,
        authorId: parseInt(document.getElementById('book-author').value)
    };

    if (!bookViewModel.title || !bookViewModel.authorId) {
        alert('Title and Author are required.');
        return;
    }

    try {
        await fetch(`${API_BASE_URL}/books/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookViewModel)
        });
        closeModal();
        getBooks(); 
    } catch (error) {
        console.error('Failed to update book:', error);
    }
}

async function showDeleteBookConfirm(id) {
     try {
        const response = await fetch(`${API_BASE_URL}/books/${id}`);
        const book = await response.json();
        modalTitle.innerText = 'Delete Book';
        modalBody.innerHTML = `<p>Are you sure you want to delete the book "<strong>${book.title}</strong>"?</p>`;
        modalFooter.innerHTML = `<button class="delete-btn" onclick="deleteBook(${id})">Confirm Delete</button>`;
        openModal();
    } catch (error) {
        console.error('Failed to fetch book details:', error);
    }
}

async function deleteBook(id) {
    try {
        await fetch(`${API_BASE_URL}/books/${id}`, {
            method: 'DELETE'
        });
        closeModal();
        getBooks(); 
    } catch (error) {
        console.error('Failed to delete book:', error);
    }
}

async function showBookDetails(id) {
     try {
        const response = await fetch(`${API_BASE_URL}/books/${id}`);
        const book = await response.json();
        modalTitle.innerText = 'Book Details';
        modalBody.innerHTML = `
            <p><strong>ID:</strong> ${book.id}</p>
            <p><strong>Title:</strong> ${book.title}</p>
            <p><strong>Description:</strong> ${book.description || 'N/A'}</p>
            <p><strong>Author:</strong> ${book.author.name}</p>
        `;
        modalFooter.innerHTML = '';
        openModal();
    } catch (error) {
        console.error('Failed to fetch book details:', error);
    }
}