// =============================
// SocialHub - script.js Part 1
// =============================

// Elements
const postInput = document.getElementById("postInput");
const postImage = document.getElementById("postImage");
const postBtn = document.getElementById("postBtn");
const feed = document.getElementById("feed");

const followBtn = document.getElementById("followBtn");
const searchUser = document.getElementById("searchUser");

const postsCount = document.getElementById("postsCount");
const likesCount = document.getElementById("likesCount");
const commentCount = document.getElementById("commentCount");

const themeToggle = document.getElementById("themeToggle");

// Local Storage
let posts = JSON.parse(localStorage.getItem("posts")) || [];
let following = false;

// =============================
// Save Data
// =============================

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

// =============================
// Display Posts
// =============================

function displayPosts() {

    feed.innerHTML = "";

    let totalLikes = 0;
    let totalComments = 0;

    posts.forEach((post, index) => {

        totalLikes += post.likes;
        totalComments += post.comments.length;

        const div = document.createElement("div");

        div.className = "post";

        div.innerHTML = `

        <h3>👤 Aditya Kumar</h3>

        <small>${post.date}</small>

        <p>${post.text}</p>

        ${
            post.image
            ? `<img src="${post.image}" class="post-image">`
            : ""
        }

        <br>

        <button class="like" onclick="likePost(${index})">
        ❤️ ${post.likes}
        </button>

        <button class="comment" onclick="commentPost(${index})">
        💬 Comment
        </button>

        <button class="delete" onclick="deletePost(${index})">
        🗑 Delete
        </button>

        <button onclick="editPost(${index})">
        ✏ Edit
        </button>

        <div class="share-buttons">

        <button onclick="shareWhatsApp(${index})">
        <i class="fa-brands fa-whatsapp"></i>
        </button>

        <button onclick="shareFacebook(${index})">
        <i class="fa-brands fa-facebook"></i>
        </button>

        <button onclick="shareLinkedIn(${index})">
        <i class="fa-brands fa-linkedin"></i>
        </button>

        <button onclick="shareTwitter(${index})">
        <i class="fa-brands fa-x-twitter"></i>
        </button>

        </div>

        <div id="comment-${index}">
        ${
            post.comments
            .map(c => `<p>💬 ${c}</p>`)
            .join("")
        }
        </div>

        `;

        feed.appendChild(div);

    });

    if(postsCount) postsCount.innerHTML = posts.length;
    if(likesCount) likesCount.innerHTML = totalLikes;
    if(commentCount) commentCount.innerHTML = totalComments;

    savePosts();

}

// First Load
displayPosts();
// =============================
// Create New Post
// =============================

postBtn.onclick = function () {

    if (
        postInput.value.trim() === "" &&
        postImage.files.length === 0
    ) {
        alert("Please write something or select an image.");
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

    showToast("✅ Post Created Successfully");

    displayPosts();

};

// =============================
// Like Post
// =============================

function likePost(index){

    posts[index].likes++;

    showToast("❤️ Post Liked");

    displayPosts();

}

// =============================
// Delete Post
// =============================

function deletePost(index){

    if(confirm("Delete this post?")){

        posts.splice(index,1);

        showToast("🗑️ Post Deleted");

        displayPosts();

    }

}

// =============================
// Comment
// =============================

function commentPost(index){

    const comment = prompt("Write your comment");

    if(comment && comment.trim() !== ""){

        posts[index].comments.push(comment);

        showToast("💬 Comment Added");

        displayPosts();

    }

}

// =============================
// Edit Post
// =============================

function editPost(index){

    const newText = prompt(
        "Edit your post",
        posts[index].text
    );

    if(newText && newText.trim() !== ""){

        posts[index].text = newText;

        showToast("✏️ Post Updated");

        displayPosts();

    }

}
// =============================
// WhatsApp Share
// =============================

function shareWhatsApp(index){

    const text = encodeURIComponent(posts[index].text);

    window.open(
        `https://wa.me/?text=${text}`,
        "_blank"
    );

}

// =============================
// Facebook Share
// =============================

function shareFacebook(index){

    const url = encodeURIComponent(window.location.href);

    window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        "_blank"
    );

}

// =============================
// LinkedIn Share
// =============================

function shareLinkedIn(index){

    const url = encodeURIComponent(window.location.href);

    window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        "_blank"
    );

}

// =============================
// Twitter (X) Share
// =============================

function shareTwitter(index){

    const text = encodeURIComponent(posts[index].text);

    window.open(
        `https://twitter.com/intent/tweet?text=${text}`,
        "_blank"
    );

}

// =============================
// Follow / Unfollow
// =============================

followBtn.onclick = function(){

    following = !following;

    if(following){

        followBtn.innerHTML = "✅ Following";
        followBtn.style.background = "green";

        showToast("You are now following");

    }else{

        followBtn.innerHTML = "Follow";
        followBtn.style.background = "#1877f2";

        showToast("Unfollowed");

    }

};

// =============================
// Search Posts
// =============================

searchUser.onkeyup = function(){

    const value = searchUser.value.toLowerCase();

    const cards = document.querySelectorAll(".post");

    cards.forEach(card=>{

        if(card.innerText.toLowerCase().includes(value)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

};

// =============================
// Dark Mode
// =============================

themeToggle.onclick = function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeToggle.innerHTML = "☀ Light Mode";

    }else{

        themeToggle.innerHTML = "🌙 Dark Mode";

    }

};

// =============================
// Live Clock
// =============================

function updateClock(){

    const now = new Date();

    const time = document.getElementById("time");

    if(time){

        time.innerHTML = now.toLocaleTimeString();

    }

}

setInterval(updateClock,1000);

updateClock();

// =============================
// Toast Notification
// =============================

function showToast(message){

    const toast = document.getElementById("toast");

    if(!toast) return;

    toast.innerHTML = message;

    toast.style.display = "block";

    setTimeout(()=>{

        toast.style.display = "none";

    },2000);

}

// =============================
// Profile Image Upload
// =============================

const profileUpload = document.getElementById("profileUpload");

if(profileUpload){

    profileUpload.addEventListener("change",function(){

        const file = this.files[0];

        if(!file) return;

        const reader = new FileReader();

        reader.onload = function(e){

            const profileImage =
            document.getElementById("profileImage");

            if(profileImage){

                profileImage.src = e.target.result;

                localStorage.setItem(
                    "profileImage",
                    e.target.result
                );

                showToast("✅ Profile Updated");

            }

        };

        reader.readAsDataURL(file);

    });

}

// =============================
// Load Saved Profile Image
// =============================

const savedProfile =
localStorage.getItem("profileImage");

if(savedProfile){

    const profileImage =
    document.getElementById("profileImage");

    if(profileImage){

        profileImage.src = savedProfile;

    }

}

// =============================
// Dashboard Update
// =============================

function updateDashboard(){

    let totalLikes = 0;

    let totalComments = 0;

    posts.forEach(post=>{

        totalLikes += post.likes;

        totalComments += post.comments.length;

    });

    if(postsCount)
        postsCount.innerHTML = posts.length;

    const profilePosts =
    document.getElementById("profilePosts");

    if(profilePosts)
        profilePosts.innerHTML = posts.length;

    if(likesCount)
        likesCount.innerHTML = totalLikes;

    if(commentCount)
        commentCount.innerHTML = totalComments;

}

// =============================
// Mobile Menu
// =============================

const menuBtn =
document.getElementById("menuBtn");

const navLinks =
document.querySelector("nav ul");

if(menuBtn){

    menuBtn.onclick = function(){

        if(navLinks.style.display === "flex"){

            navLinks.style.display = "none";

        }else{

            navLinks.style.display = "flex";

            navLinks.style.flexDirection = "column";

        }

    };

}

// =============================
// Initialize Project
// =============================

displayPosts();

updateDashboard();

showToast("🎉 Welcome to SocialHub");