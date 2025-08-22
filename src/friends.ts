import * as readline from 'readline';
import * as fs from 'fs';

type FriendList = {
  count: number;
  friends: {
    firstName: string;
    lastName: string;
  }[];
};

const FILE_PATH = 'friends.json';

function loadFriendList(): FriendList {
  if (fs.existsSync(FILE_PATH)) {
    const data = fs.readFileSync(FILE_PATH, 'utf-8');
    return JSON.parse(data);
  }
  return { count: 0, friends: [] };
}

function saveFriendList(friendList: FriendList) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(friendList, null, 2));
}

function renderFriendList(friendList: FriendList) {
  console.log(`You have ${friendList.count} friends:`);
  friendList.friends.forEach((friend, index) => {
    console.log(`${index + 1}. ${friend.firstName} ${friend.lastName}`);
  });
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const friendList: FriendList = loadFriendList();
renderFriendList(friendList);

function addFriend() {
  rl.question('Enter first name: ', (firstName) => {
    rl.question('Enter last name: ', (lastName) => {
      friendList.friends.push({ firstName, lastName });
      friendList.count = friendList.friends.length;
      console.log('Friend added successfully!');
      saveFriendList(friendList);
      renderFriendList(friendList);
      askForMore();
    });
  });
}

function askForMore() {
  rl.question('Do you want to add another friend? (yes/no): ', (answer) => {
    if (answer.toLowerCase() === 'yes') {
      addFriend();
    } else {
      console.log('Exiting...');
      rl.close();
    }
  });
}

console.log('Welcome to the Friend List Manager!');
addFriend();