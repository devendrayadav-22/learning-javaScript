const AccountId = 111;
let AccountEmail = "js@gmail.com"
var AccountPassward = "3434" // not use because it has global scope
accountCity = "Indore"  // not use but you can
let AccountState

console.table([AccountId, AccountEmail, AccountPassward, accountCity])
// AccountEmail = 2 // const not changes
AccountEmail = "dev@gmail.com"
AccountPassward = "1212"
accountCity = "Bhopal"
console.log("After change");

console.table([AccountId, AccountEmail, AccountPassward, accountCity, AccountState])

