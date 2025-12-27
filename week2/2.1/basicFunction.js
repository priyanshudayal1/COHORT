
//synchronous code --> runs line by line in sequence
function add(a,b){
    return a+b;
};

function sumN(n){
    let ans=0;
    for(let i=0;i<=n;i++){
        ans=ans+i;
    }
    return ans;
}

console.log(add(4,5))


console.log(sumN(5))
console.log(sumN(100))