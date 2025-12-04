const ok = [
    {
        title: 'chee',
        author: 'misterChee'
    }
];

ok.forEach(book => {
    const title = book.title;
    const author = book.author;
    console.log(`${title} by ${author}`);
});