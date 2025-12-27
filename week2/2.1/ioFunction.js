const fs=require('fs');

const content= fs.readFileSync("d:/COHORT/week2/a.txt",'utf-8');

console.log(content);


const conetent2= fs.readFile("d:/COHORT/week2/a.txt",'utf-8',(err,content)=>{
    console.log(content)
});

conetent2