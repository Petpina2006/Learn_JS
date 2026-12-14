const bookForm = document.getElementById('bookform');
const bookTable = document.getElementById('booktable').getElementsByTagName('tbody')[0];
const title= document.getElementById('booktitle');
const author= document.getElementById('bookauthor');
const info= document.getElementById('booktablebody');

bookForm.addEventListener('submit', function(event) {
    event.preventDefault();
    info.innerHTML += `<tr><td>${title.value}</td><td>${author.value}</td></tr>`;    
    title.value = '';
    title.focus();
    author.value = '';
    author.focus();
})