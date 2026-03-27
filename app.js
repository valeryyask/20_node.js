const express = require('express');
const { engine } = require('express-handlebars');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const dataFile = path.join(__dirname, 'phonebook.json');

// Настройка Handlebars
app.engine('.hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    helpers: {
        cancelButton: () => '<a href="/" class="btn btn-cancel">Отказаться</a>'
    }
}));
app.set('view engine', '.hbs');
app.set('views', path.join(__dirname, 'views'));

// Настройка статики и парсинга тела запроса
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Вспомогательные функции для работы с JSON
const getContacts = () => JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const saveContacts = (data) => fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));

// Маршруты
// GET:/ - Отображает начальную форму
app.get('/', (req, res) => {
    res.render('index', { contacts: getContacts() });
});

// GET:/Add - Отображает форму добавления
app.get('/Add', (req, res) => {
    res.render('add', { contacts: getContacts(), disabledRows: true });
});

// POST:/Add - Добавляет строку в json-файл
app.post('/Add', (req, res) => {
    const contacts = getContacts();
    contacts.push({ name: req.body.name, phone: req.body.phone });
    saveContacts(contacts);
    res.redirect('/');
});

// GET:/Update - Отображает форму изменения для выбранной строки
app.get('/Update', (req, res) => {
    const contacts = getContacts();
    const selectedContact = contacts.find(c => c.name === req.query.name);
    res.render('update', { contacts, disabledRows: true, selected: selectedContact });
});

// POST:/Update - Изменяет строку в json-файле
app.post('/Update', (req, res) => {
    let contacts = getContacts();
    const index = contacts.findIndex(c => c.name === req.body.oldName);
    if (index !== -1) {
        contacts[index] = { name: req.body.name, phone: req.body.phone };
        saveContacts(contacts);
    }
    res.redirect('/');
});

// POST:/Delete - Удаляет строку в json-файле
app.post('/Delete', (req, res) => {
    let contacts = getContacts();
    contacts = contacts.filter(c => c.name !== req.body.oldName);
    saveContacts(contacts);
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});