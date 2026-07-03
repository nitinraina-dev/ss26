const button = document.getElementById("btn");
const list = document.getElementById("postList");



button.addEventListener("click",()=>{
getData()
})


async function getData() {

    try{

const response = await fetch("https://jsonplaceholder.typicode.com/users");
const data=await response.json();
data.forEach((c)=>{
let li = document.createElement("li");
li.innerHTML=c.name;

list.append(li)
})

    }catch{

    }
    
}

console.log("here")