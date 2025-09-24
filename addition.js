const { read } = require('fs');
const http = require('http');
const server = http.createServer((req, res) => {
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });
    readline.question('Enter first number: ', num1 => {
        readline.question('Enter second number: ', num2 => {
            let c = parseInt(num1) + parseInt(num2);
            res.end("Addition is " + c);
        });
    })

});
server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
})

