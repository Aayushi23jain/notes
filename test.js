const fs = require('fs');
// fs.writeFile('test.txt', 'Hello, World!', (err) => {});
// fs.readFile('test.txt', 'utf8', (err, result) => {
//     if(err){
//         console.error(err);
//     }
//     else{
//         console.log(result);
//     }
// });
// fs.appendFile('test.txt','\nI am Aayushi Jain',(err)=>{});
// fs.readFile('test.txt', 'utf8', (err, result) => {
//     if(err){
//         console.error(err);
//     }
//     else{
//         console.log(result);
//     }
// });
// fs.mkdir('Data/a/b/', { recursive: true },(err) => {});
// fs.readdir('Data/a/', (err, files) => {
//     if(err){
//         console.error(err);
//     }   
//     else{
//         console.log(files);
//     }
// });
fs.rename('test.txt','test1.txt',(err)=>{
    if(err){
        console.error(err);
    }
    else
    {
        console.log('File renamed successfully');
    }
});