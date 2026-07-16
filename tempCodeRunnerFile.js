const postInput = document.getElementById("postInput");
const postBtn = document.getElementById("postBtn");
const feed = document.getElementById("feed");

const followBtn = document.getElementById("followBtn");
const postsCount = document.getElementById("postsCount");
const searchUser = document.getElementById("searchUser");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

let following = false;

//  Show Posts 

function displayPosts() {

    feed.innerHTML = "";

    posts.forEach((post, index) => {

        const div = document.createElement("div");

        div.className = "post";

        div.innerHTML = `

        <h3>👤 Aditya Kumar</h3>

        <small>${post.date}</small>

        <p>${post.text}</p>

        <button class="like" onclick="likePost(${index})">
        ❤️ ${post.likes}
        </button>

        <button class="comment" onclick="commentPost(${index})">
        💬 Comment
        </button>

        <button class="delete" onclick="deletePost(${index})">
        🗑 Delete
        </button>

        <div id="comment-${index}">
        ${post.comments.map(c => `<p>💬 ${c}</p>`).join("")}
        </div>

        `;

        feed.appendChild(div);

    });

    postsCount.innerHTML = posts.length;

    localStorage.setItem("posts", JSON.stringify(posts));

}

//  Create Post 

const postImage = document.getElementById("postImage");

postBtn.onclick = function () {

    if (
        postInput.value.trim() === "" &&
        postImage.files.length === 0
    ) {
        alert("Write something or select an image.");
        return;
    }

    let imageURL = "";

    if (postImage.files.length > 0) {
        imageURL = URL.createObjectURL(postImage.files[0]);
    }

    posts.unshift({
        text: postInput.value,
        image: imageURL,
        likes: 0,
        comments: [],
        date: new Date().toLocaleString()
    });

    postInput.value = "";
    postImage.value = "";

    displayPosts();
    
};
// Like 

function likePost(index) {

    posts[index].likes++;

    displayPosts();

}

//  Delete 

function deletePost(index) {

    if (confirm("Delete this post?")) {

        posts.splice(index, 1);

        displayPosts();

    }

}

//  Comment 

function commentPost(index) {

    let comment = prompt("Write your comment");

    if (comment != null && comment.trim() != "") {

        posts[index].comments.push(comment);

        displayPosts();

    }

}

//  Follow 

followBtn.onclick = function () {

    following = !following;

    if (following) {

        followBtn.innerHTML = "Following";

        followBtn.style.background = "green";

    }

    else {

        followBtn.innerHTML = "Follow";

        followBtn.style.background = "#1877f2";

    }

};

// Search 

searchUser.onkeyup = function () {

    let value = searchUser.value.toLowerCase();

    let cards = document.querySelectorAll(".post");

    cards.forEach(card => {

        if (card.innerText.toLowerCase().includes(value)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

};

//  First Load 

displayPosts();
//  Toast 

function showToast(message){

const toast=document.getElementById("toast");

toast.innerHTML=message;

toast.style.display="block";

setTimeout(()=>{

toast.style.display="none";

},2000);

}

//  Dark Mode 

const themeToggle=document.getElementById("themeToggle");

themeToggle.onclick=function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeToggle.innerHTML="☀ Light Mode";

}else{

themeToggle.innerHTML="🌙 Dark Mode";

}

};

//  Live Clock 

function updateClock(){

const now=new Date();

document.getElementById("time").innerHTML=

now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();

// Edit Post 

function editPost(index){

let text=prompt("Edit Post",posts[index].text);

if(text!=null && text.trim()!=""){

posts[index].text=text;

displayPosts();

showToast("✏️ Post Updated");

}

}

// Share 

function sharePost(index){

navigator.clipboard.writeText(posts[index].text);

showToast("📤 Post Copied");

}

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector("nav ul");

menuBtn.onclick = () => {

if(navLinks.style.display=="flex"){

navLinks.style.display="none";

}else{

navLinks.style.display="flex";

navLinks.style.flexDirection="column";

}

};