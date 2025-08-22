"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var fs = require("fs");
var FILE_PATH = 'friends.json';
function loadFriendList() {
    if (fs.existsSync(FILE_PATH)) {
        var data = fs.readFileSync(FILE_PATH, 'utf-8');
        return JSON.parse(data);
    }
    return { count: 0, friends: [] };
}
function saveFriendList(friendList) {
    fs.writeFileSync(FILE_PATH, JSON.stringify(friendList, null, 2));
}
function renderFriendList(friendList) {
    console.log("You have ".concat(friendList.count, " friends:"));
    friendList.friends.forEach(function (friend, index) {
        console.log("".concat(index + 1, ". ").concat(friend.firstName, " ").concat(friend.lastName));
    });
}
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var friendList = loadFriendList();
renderFriendList(friendList);
function addFriend() {
    rl.question('Enter first name: ', function (firstName) {
        rl.question('Enter last name: ', function (lastName) {
            friendList.friends.push({ firstName: firstName, lastName: lastName });
            friendList.count = friendList.friends.length;
            console.log('Friend added successfully!');
            saveFriendList(friendList);
            renderFriendList(friendList);
            askForMore();
        });
    });
}
function askForMore() {
    rl.question('Do you want to add another friend? (yes/no): ', function (answer) {
        if (answer.toLowerCase() === 'yes') {
            addFriend();
        }
        else {
            console.log('Exiting...');
            rl.close();
        }
    });
}
console.log('Welcome to the Friend List Manager!');
addFriend();
