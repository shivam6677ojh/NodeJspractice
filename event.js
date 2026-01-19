const EventEmit = require('node:events');
const obj = new EventEmit();


obj.on('task1', (task1) => {
    console.log('task1', task1)
});
obj.on('task2', (task2)  => {
    console.log('task2', task2);
});

setImmediate(() => {
    obj.emit('task2',n);
});
// obj.emit('task1',45);

// setTimeout(() => {
//     obj.emit('task2');
// },4000);

// let  n = 200;
// setInterval(()=>{
//     obj.emit('task2',n);
//     n+=200;
// },2000);


