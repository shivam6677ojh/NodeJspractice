const fs = require('fs');

const readstream = fs.createReadStream('example1.txt', { encoding: 'utf-8' });

readstream.on('data', (chunk) => {
    console.log('Received chunk:', chunk);
});

readstream.on('end', () => {
    console.log('No more data to read.');
});

readstream.on('error', (err) => {
    console.error('Error while reading file:', err);
});
