const postsContainer = document.getElementById("posts");
const loadButton = document.getElementById("loadPosts");

// Fetch posts using async/await
async function fetchPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const posts = await response.json();

        displayRandomPosts(posts);
    } catch (error) {
        console.error("Error fetching posts:", error);
        postsContainer.innerHTML = "<p>Failed to load posts.</p>";
    }
}

// Display random posts
function displayRandomPosts(posts) {
    postsContainer.innerHTML = "";

    // Shuffle posts and take first 5
    const randomPosts = posts
        .sort(() => 0.5 - Math.random())
        .slice(0, 5);

    // Loop through posts and display them
    randomPosts.forEach(post => {
        const postElement = document.createElement("div");

        postElement.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <hr>
        `;

        postsContainer.appendChild(postElement);
    });
}

// Button click event
loadButton.addEventListener("click", fetchPosts);