// Write your code here!
async function fetchPosts() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await response.json();
  displayPosts(posts);
}

function displayPosts(posts) {
  const postList = document.getElementById('post-list');

  posts.forEach(post => {
    const postItem = document.createElement('li');

    const postTitle = document.createElement('h1');
    postTitle.textContent = post.title;

    const postBody = document.createElement('p');
    postBody.textContent = post.body;

    postItem.appendChild(postTitle);
    postItem.appendChild(postBody);
    postList.appendChild(postItem);
  });
}

fetchPosts();