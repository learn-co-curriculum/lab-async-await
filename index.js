/ /function to fetch and display random posts 
async function displayrandomPosts() {
    const url = 'https : //typicode.com';


    try { 
        // 1. fetch data from the external API
        const response = await fetch(`${url}/posts`);

        // check if request was successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // 2. parse the response as JSON
        const posts = await response.json();

        // 3. loop through the posts (limiting to 5 this example) 
        console.log("-- social media feed --");
        posts.slice(0, 5).forEach(post => {
            console.log('post ID:', post.id);
            console.log('title:', post.title);
            console.log('body:', post.body);
            console.log('-------------------');

    } catch (error) {
        // handle any errors that occur during the fetch or parsing
        console.error('Error fetching posts:', error);
    }
}

// call the function to display random posts
displayrandomPosts();   

    
