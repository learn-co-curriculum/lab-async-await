// Function to display posts
function displayPosts(posts) {
  const ul = document.getElementById('post-list');
  posts.forEach(post => {
    const li = document.createElement('li');
    const h1 = document.createElement('h1');
    h1.textContent = post.title;
    const p = document.createElement('p');
    p.textContent = post.body;
    li.appendChild(h1);
    li.appendChild(p);
    ul.appendChild(li);
  });
}

// Fetch data from the API
fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => response.json())
  .then(posts => displayPosts(posts));

// Refactor with Async/Await
async function fetchPosts() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await response.json();
  displayPosts(posts);
}

// Uncomment the line below to use async/await version
// fetchPosts();
