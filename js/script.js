// let obj={
//     name:"nitin",
//     sem:8,
//     isPassed:true
// }


// obj.name="rohan"

// obj.new="new value"



// console.log(obj["name"])


// a=10;
// b=90;
// let c= (a==b)?"hi":"hello"


// let a = (true)||(!true)










// let age = Number(prompt("Enter your age"));

// if (age === 18) {

//     let name = prompt("enter your name")
//     if (name === "rohan") {

//         console.log("Can  vote only if rohan")
//     } else {
//         console.log("can not vote we need to check")
//     }
// } else if (age > 18) {
//     console.log("Can vote")
// } else if (age < 18) {
//     console.log("Can't vote")
// } else {
//     console.log("we need to check")
// }

// let day = 4;



// switch (day) {
//     case 1:
//         console.log("monday");
//         break;

//     case 2:
//         console.log("tuesday");
//         break;

//     case 3:
//         console.log("wednesday");
//         break;

//     default:
//         console.log(day);
// }
// let age=89;

// switch (true) {

//     case age > 18:
//         console.log("true here");
//         break;
//     case age >21:
//         console.log("true here 2");
//         break;
//     case age === 18:
//         console.log("true here 3");
//         break;
//     default:
//         console.log("unexpected false");

// }



// let arr= [4,5,"hello",99,true,false,"new here",12,56];


// // let newArr= arr.slice(3,6)

// // console.log(arr);
// // console.log(newArr)

// arr.splice(3,0,"new 1","new 2");
// console.log(arr)


// for (let i=0;i<9;i++){


//     console.log(i)
// }
// let i=0;

// while(i<9){

// console.log(i)
// i++;
// }
// let i=0;

// do{
// console.log(i)
// ++i;
// }while(i<9);


// let res=90;
// let guess= Number(prompt("guess"));
// while (guess !== res){
//     console.log("not true");
//     if(guess<res){
//         console.log("guess higher")
//     }else if(guess>res){
//         console.log("guess lower")
//     }
//     guess= Number(prompt("guess"));
// }

// console.log("won")





// let choice;

// do {
//     choice = Number(prompt(`
// 1. View Profile
// 2. Edit Profile
// 3. Exit
// `));

//     console.log("You selected:", choice);

// } while (choice !== 3);

// console.log("Program Closed");
// let arr=[1,9,8,7,11,3,4,4];

// let [x,y]=arr;
// console.log(x)

// let [a,b,c,d,...ar2]=arr

// console.log(ar2)



// let a=90;
// let b=91;


// [a,b]=[b,a]

// let name="Aryan";

// let obj={name}

// console.log(obj.name)
// const user = { name: "Nitin",age: 25, role: "Developer" };

// const { name, ...rest } = user;

// console.log(name); // "Nitin"
// console.log(rest); // { age: 25, role: "Developer" }

// function greet() {
//   console.log("Hello, World!");
// }




// let a = function (){
//     console.log("hello")
// }

// a()


// const add = (a, b) => {

//   return a + b;
// };
// console.log(add(3,4))


// let a =()=>{

// }


// (()=> {
//   console.log("This function runs immediately!");
// })();


// (function (a,b){
//     console.log(a+b)
// })(5,6)


// function greet(name){
//     console.log("hello ",name,"how are you")
// }

// function hi(){
//     console.log("i am high")
// }
// greet(hi())


// setTimeout(()=>{
//     console.log("here")
// },3000)




function loginUser(username, callback) {
    setTimeout(() => {
        console.log("User logged in");
        callback({ username });
    }, 1000);
}

function getUserProfile(user, callback) {
    setTimeout(() => {
        console.log("Fetched user profile");
        callback({ ...user, profile: "Full Profile Data" });
    }, 1000);
}


function getUserPosts(profile, callback) {
    setTimeout(() => {
        console.log("Fetched user posts");
        callback(["Post 1", "Post 2"]);
    }, 1000);
}

function getPostComments(posts, callback) {
    setTimeout(() => {
        console.log("Fetched comments for posts");
        callback(["Nice post!", "Great read!"]);
    }, 1000);
}

// 🧨 Callback Hell in action
// loginUser("john", function(user) {
//   getUserProfile(user, function(profile) {
//     getUserPosts(profile, function(posts) {
//       getPostComments(posts, function(comments) {
//         console.log("Final Result:", comments);
//       });
//     });
//   });
// });
// loginUser("name",function (userData){
// getUserProfile(userData,function(profile){
//     getUserPosts(profile,function (posts){
//         getPostComments(posts,function(comments){
//             console.log(comments)
//         })
//     })
// })
//     }
// )
// let age=0;

// const myPromise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     if(age>18){
//         resolve("can vote")
//     }else{
//         reject("can not vote")
//     }
//   }, 1000);
// });
// myPromise
// .then(result=>console.log(result))
// .catch(rejection=>console.log(rejection))

// async function handlePromise() {
//     try {
//         const result = await myPromise;
//         console.log(result);
//     } catch (error) {
//         console.log(error);
//     }
// }

// handlePromise();
// let a=90;
// try{
//     console.log(a)
// }catch(error){
//     console.log(error)
// }


// function double(num) {
//   return new Promise((resolve) => {
//     setTimeout(function(){
//         resolve(num * 2)}, 500);
//   });
// }

// double(2)
//   .then(result => double(result))
//   .then(result=>console.log(result))


// function loginUser(username) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("User logged in");
//             resolve({ username });
//         }, 1000);
//     });
// }


// function getUserProfile(user) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("Fetched user profile");
//             resolve({ ...user, profile: "Full Profile Data" });
//         }, 1000);
//     });
// }



// function getUserPosts(profile) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("Fetched user posts");
//             resolve(["Post 1", "Post 2"]);
//         }, 1000);
//     });
// }

// function getPostComments(posts) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("Fetched comments for posts");
//             resolve(["Nice post!", "Great read!"]);
//         }, 1000);
//     });
// }

// async function run() {
//   try {
//     const user = await loginUser("john");
//     const profile = await getUserProfile(user);
//     const posts = await getUserPosts(profile);
//     const comments = await getPostComments(posts);

//     console.log("Final Result:", comments);
//   } catch (error) {
//     console.error("Something went wrong:", error);
//   }
// }

// run();


// let arr=[2,3,4,6]
// arr.forEach((element,index,array)=>{
//     element=element*2;
//     console.log(index)
// });

let students = [
    { name: "aryan" },
    { name: "keshav" },
    { name: "shivansh" }
]

// students.forEach(
// (c,i)=>{
// console.log(c.name)
// }

// )

// let c = [3, 4, 5, 9, 8]
// c.map((element, index, array) => {
//     console.log(element)
//     return element*=2;
// })

let arr=[2,8,7,6,5,3,2,0];


// let d=arr.filter((c)=>{
//     return c%2===0;
// })
// console.log(d)


// cart=[{name:"tshirt",size:"m",price:20}]

array.reduce((accumulator,current)=>{
    return updatedAccumulator;
}, initialValue);


const cart = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        quantity: 1
    },
    {
        id: 2,
        name: "Mouse",
        price: 1000,
        quantity: 2
    },
    {
        id: 3,
        name: "Keyboard",
        price: 2000,
        quantity: 1
    }
];

cart.reduce((total,item)=>{

return total +(item.price * item.quantity)

})