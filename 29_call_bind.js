//--------------call---------------
/*
function SetUsername(username) {
    //complex DB calls
    this.username = username;
}
function createUser(username, email, password) {
    SetUsername(username)

    this.email = email;
    this.password = password
}

const dev = new createUser("Dev", "dev@example.com", "123");
console.log(dev);  //createUser { email: 'dev@example.com', password: '123' }

//we are not able to access username here
*/

function SetUsername(username) {
    //complex DB calls
    this.username = username;
}
function createUser(username, email, password) {
    SetUsername.call(this, username)    //.call for holding reference of username, adding this argument help to store value beacause function is no more present in memory

    this.email = email;
    this.password = password
}

const dev = new createUser("Dev", "dev@example.com", "123");
// console.log(dev);

//----------------------bind--------------
