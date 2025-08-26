const express = require('express')
const app = express();
const PORT = 4444
const fs = require('fs')
const DATA_LOCATION = './data.json'


app.use(express.json())

if (!fs.existsSync(DATA_LOCATION)) fs.writeFileSync(DATA_LOCATION, '[]')
    
const readData = () => JSON.parse(fs.readFileSync(DATA_LOCATION, 'utf-8')) 
const modifyData = (data) => fs.writeFileSync(DATA_LOCATION, JSON.stringify(data, null, 2))

app.get('/', (req, res) => {
    res.send("welcome to Sarah's app")
});



// creating a book
app.post("/createBook", (req, res) => {
    const books = readData()
    const newBook = {
        id: Date.now(), ...req.body
    }
    books.push(newBook)
    modifyData(books)
    res.status(201).json(newBook)
});
   
// get a particular book

app.get('/getABook/:id', (req, res) => {
    try {
        const books = readData();
        const bookId = parseInt(req.params.id);
        const book = books.find(b => b.id === bookId);
        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json({ book: book });
    } catch (error) {
        res.status(500).json({ error: 'Could not read book' });
    }
});
    

// to GET all the books in './data.json'

app.get('/getAllBooks', (req, res) => {
    try {
        const books = readData();
        res.json({
            message: 'Found ${books.length} books',
            books: books
        });
    } catch (error) {
        res.status(500).json({ error: 'Could not get all books' });
    }
});

// to EDIT a book or update a param e.g quantity -2

app.put('/updateBook/:id', (req, res) => {
    const books = readData();
    const bookId = parseInt(req.params.id);

    const bookIndex = books.findIndex(b => b.id === bookId);
    if (bookIndex === -1) {
        return res.status(404).json({ error: 'Book not found' });
    }

    const updatedBook = { ...books[bookIndex], ...req.body };
    books[bookIndex] = updatedBook;

    modifyData(books);
    res.json({ message: 'Book updated successfully', book: books[bookIndex]});
});
    

// to DELETE a particular book

app.delete('deleteBook/:id', (req, res) => {
    const books = readData();
    const bookId = parseInt(req.params.id);

    const bookIndex = books.findIndex(b => b.id === bookId);
    if (bookIndex === -1) {
        return res.status(404).json({ error: 'Book not found' });
    }

const deletedBook = books.splice(bookIndex, 1)[0];
modifyData(books);
res.json({ message: 'Book deleted successfully', book: deletedBook });
});



 app.listen(PORT, () => console.log("Your Server is running on PORT 4444"))
