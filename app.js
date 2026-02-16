const APIURL = "https://api.github.com/users/";
const main = document.querySelector("#main");
const searchBox = document.querySelector("#search");

const getUser = async (username) => {
    const response = await fetch(APIURL + username);
    const data = await response.json();
    
    // Yahan change kiya hai: Agar name nahi hai to login (username) use karega
    const displayName = data.name || data.login; 
    
    // Agar bio nahi hai to khali string dikhaye (null nahi)
    const userBio = data.bio ? data.bio : "";

    const card = `
        <div class="card">
            <div>
                <img class="avatar" src="${data.avatar_url}" alt="${displayName}">
            </div>
            <div class="user-info">
                <h2>${displayName}</h2>
                <p>${userBio}</p>
                <ul>
                    <li>${data.followers} <strong>Followers</strong></li>
                    <li>${data.following} <strong>Following</strong></li>
                    <li>${data.public_repos} <strong>Repos</strong></li>
                </ul>
                <div id="repos"></div>
            </div>
        </div>
    `;
    
    main.innerHTML = card;
    getRepos(username);
}

// Initial Call
getUser("lokendraff");

const getRepos = async (username) => {
    const repos = document.querySelector("#repos");
    const response = await fetch(APIURL + username + "/repos");
    const data = await response.json();

    data.forEach(
        (item) => {
            const elem = document.createElement("a");
            elem.classList.add("repo");
            elem.href = item.html_url;
            elem.innerText = item.name;
            elem.target = "_blank";
            repos.appendChild(elem);
        }
    )
}

const formSubmit = () => {
    if (searchBox.value != "") {
        getUser(searchBox.value);
        searchBox.value = ""
    }
    return false;
}

searchBox.addEventListener("focusout", function() {
    formSubmit()
})