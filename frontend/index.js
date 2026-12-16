// alert("Hello from js!");

var users = [
    {
        "name":"John Doe",
        "gender":"male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"female",
        "image":"jane.png"
    }
];

var CurId=0;

function toggleuser(){
     CurId = 1 - CurId;

     var userName = document.getElementById("user-name");
     var userGender = document.getElementById("user-gender");
     var userImage= document.getElementById("user-image");

    userName.innerHTML = users[CurId].name;
    userGender.innerHTML = users[CurId].gender;
    userImage.src = users[CurId].image;
}
function randomuser() {
    fetch('https://randomuser.me/api/')
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");
            var userImage = document.getElementById("user-image");

            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
            userImage.src = data.results[0].picture.large;
        })
        .catch(function(err) {
            console.log("Error occurred:"+err);
        })
}