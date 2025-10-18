const form = document.querySelector('[data-serach-form]')
const input = document.querySelector('[data-search-input]')
const userInfoContainer = document.querySelector('[data-user-info-container]')
const reposCont = document.querySelector('[data-repos-cont]')
const API_GITHUB ="https://api.github.com/users"
form.addEventListener('submit', async(e)=>{
    e.preventDefault()
    const userName = input.value.trim();
    if(!userName){
        alert("Enter a username");
        return
    }

    userInfoContainer.innerHTML=`<p>Loading...</p>`
    userInfoContainer.innerHTML=""
try {
    const userRespons = await fetch(`${API_GITHUB}/${userName}`)
    const userData = await userRespons.json();
    if(!userRespons.ok)throw new Error('User not found')
     userInfoContainer.innerHTML =`
    <div>
        <img src="${userData.avatar_url}" alt="${userData.login}">
        <h2>${userData.name || userData.login}</h2>
        <p>${userData.bio ||"No bio yet"}</p>

    </div>
     `
    const reposRespons = await fetch(userData.repos_url)
    if(!userRespons.ok)throw new Error('error in repos')
    const repos = await reposRespons.json()
    if(repos.length){
        reposCont.innerHTML=`<h3>Repositories:</h3>`
        repos.forEach(rep =>{
            reposCont.innerHTML += `
            <div class='repo'>
            <a href="${rep.html_url}" target="_blank">${rep.name}</a>
            </div>`
        })
    }else{
        reposCont.innerHTML=`<p>No repositories found</p>`
    }
} catch (error) {
    userInfoContainer.innerHTML=`<p>${error.message}</p>`
}
})