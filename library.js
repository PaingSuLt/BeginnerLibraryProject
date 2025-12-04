const myLibrary = [];

function book(title, author, read, pages) {
    this.title = title;
    this.author = author;
    this.read = read;
    this.pages = pages;
}

function addBookToLibrary(title, author, read, pages) {
    const newBook = new book(title, author, read, pages);
    myLibrary.push(newBook);
    return newBook;
}


const add = document.getElementById('add');

add.addEventListener('click', function() {
    if (form.style.display === 'none') {
        form.style.display = 'block';
    } else {
        form.style.display = 'none';
    }
})

const entireSection = document.getElementById('displaySection');

const display = document.getElementById('display');

const form = document.getElementById('form');

form.addEventListener('submit', e => {
    e.preventDefault();

    const titleValue = document.getElementById('inputTitle').value;
    const authorValue = document.getElementById('inputAuthor').value;
    const pagesValue = document.getElementById('inputPages').value;

    const newBook = addBookToLibrary(titleValue,authorValue,pagesValue);

    const tempDisplay = display.cloneNode(true);
    tempDisplay.style.display = 'block';

    tempDisplay.querySelector('#displayTitle').textContent = newBook.title;
    tempDisplay.querySelector('#displayAuthor').textContent = newBook.author;
    tempDisplay.querySelector('#displayPages').textContent = newBook.pages;
    
    entireSection.appendChild(tempDisplay);

    form.reset();
})