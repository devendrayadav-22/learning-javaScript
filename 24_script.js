
//-------------Fetching and displaying API data-------------


const btn = document.getElementById("btn");
const input = document.getElementById("username");
const container = document.getElementById("container");

btn.addEventListener("click", async function () {

    const username = input.value.trim();

    if (!username) {
        container.innerText = "Please enter a username";
        return;
    }

    container.innerText = "Loading...";

    try {
        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        container.innerHTML = "";

        const image = document.createElement("img");
        image.src = data.avatar_url;
        image.width = 150;

        const heading = document.createElement("h2");
        heading.innerText = data.name || data.login;

        const followers = document.createElement("p");
        followers.innerText = `Followers: ${data.followers}`;

        const repos = document.createElement("p");
        repos.innerText = `Repositories: ${data.public_repos}`;

        container.append(image, heading, followers, repos);

    } catch (error) {
        container.innerText = error.message;
    }
});
