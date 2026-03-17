//user name and avatar
let userAvatar = document.querySelector('.user-avatar');
let userTag = document.querySelector('.user-name');
function getUserAvatar(name){
    if (typeof(name[0]) === typeof("a") ){
            userAvatar.appendChild(document.createTextNode(name.slice(0,1).toUpperCase()));
    }else{
        console.error("there are error in user name")}
}

// language list open and close
let languageKey = document.querySelector(".language-options .lang-key")
let languageList = document.querySelector(".language-options .lang-list")
let languageListItems = document.querySelectorAll(".language-options .lang-list li")
languageKey.addEventListener("click" ,function(){
    languageKey.classList.toggle("active")
    if (languageKey.classList.contains("active")){
        languageList.style.display = "block"
    }else{
        languageList.style.display = "none"
    }
});
//language saved and return default
window.addEventListener("DOMContentLoaded" , function(){
    if (sessionStorage.getItem("language") !== null){
        languageListItems[0].classList.remove("active")
    }
    for (let i = 0 ; i < languageListItems.length ; i++){
        if(languageListItems[i].textContent === sessionStorage.getItem("language")){
            languageListItems[i].classList.add("active")
        }}
})
// language select and save it 
languageListItems.forEach(function(item){
    item.addEventListener("click",function(){
        languageListItems.forEach(function(item){
            item.classList.remove("active")
        })
        item.classList.add("active")
        sessionStorage.setItem("language" , item.textContent )
    })
})
// select page on dashboard
let sidebarItems = document.querySelectorAll(".sidebar > * > div")
let pages =  document.querySelectorAll(".content > * ")
window.addEventListener("DOMContentLoaded" , function(){
    if (sessionStorage.getItem("dashboard") === null){
        sidebarItems[0].classList.add("active")
    }
    if (sessionStorage.getItem("page") === null){
        pages[0].classList.add("active")
    }
    for (let i = 0 ; i < sidebarItems.length ; i++){
        if(sidebarItems[i].textContent.trim() === sessionStorage.getItem("dashboard")){
            sidebarItems[i].classList.add("active")
        }}
    for (let i = 0 ; i < pages.length ; i++){
        let activeClassPage = sidebarItems[i].textContent.trim() + "-page"
        if(activeClassPage === sessionStorage.getItem("page")){
            pages[i].classList.add("active")
        }}
    
})
sidebarItems.forEach(function(item){
    item.addEventListener("click",function(){
        sidebarItems.forEach(function(item){
            item.classList.remove("active")
        })
        item.classList.add("active")
        sessionStorage.setItem("dashboard", item.textContent.trim())
        let activeClassPage = item.textContent.trim() + "-page"
        for(let i = 0 ; i < pages.length ; i++){
            if(pages[i].classList.contains(activeClassPage)){
                pages[i].classList.add("active")
                console.log(activeClassPage)
                sessionStorage.setItem("page", activeClassPage)
            }else{
                pages[i].classList.remove("active")
            }
        } 
        
    })

})
// get data from profile sign in 
let userName = document.querySelector(".name .name-input ")
let password = document.querySelector(".pass .pass-input")
let email = document.querySelector(".email .email-input")
let age = document.querySelector(".age .age-input")
let state = document.querySelector(".state .select-state")
let gender = document.querySelector(".gender .select-gender")
let form = document.querySelector(".profile-form")
let submit = document.querySelector(".enter-data")
let dataShow = document.querySelector(".data-show")
form.addEventListener("submit" , function(){
    if(userName.value.length >= 10 && password.value.length >= 8){
        localStorage.setItem("userName" , userName.value)
        localStorage.setItem("userPassword" , password.value)
        localStorage.setItem("userAge", age.value)
        localStorage.setItem("userEmail",email.value)
        localStorage.setItem("userState", state.value)
        localStorage.setItem("userGender", gender.value)
        form.classList.add("hide")
        dataShow.classList.remove("hide")
        getUserAvatar(localStorage.getItem("userName"))

        return true
    }else{
        return false
        }
    }  
)
let Uname= localStorage.getItem("userName")
let Upass= localStorage.getItem("userPassword")
let Uage= localStorage.getItem("userAge")
let Uemail= localStorage.getItem("userEmail")
let Ustate= localStorage.getItem("userState")
let Ugender= localStorage.getItem("userGender") 
window.addEventListener("DOMContentLoaded",function(){
    if(
        Uname !== null &&
        Upass !== null &&
        Uage !== null &&
        Uemail !== null &&
        Ustate !== null &&
        Ugender !== null
    )
    {
        getUserAvatar(localStorage.getItem("userName"))
        dataShow.classList.remove("hide")
        form.classList.add("hide")
        existData(Uname,Uage,Uemail,Ustate,Ugender)
        

    }
})
// existing-profile
let ageShow = document.querySelector(".data-show > .show-content > .age-show > p")
let nameShow = document.querySelector(".data-show > .show-content > .name-show > p")
let stateShow = document.querySelector(".data-show > .show-content > .state-show > p")
let genderShow = document.querySelector(".data-show > .show-content > .gender-show > p")
let emailShow = document.querySelector(".data-show > .show-content > .email-show > p")
let del = document.querySelector(".data-show > .change > .del")
let edi = document.querySelector(".data-show > .change > .edit")
function existData(name,age,email,state,gender){
    nameShow.appendChild(document.createTextNode(name))
    ageShow.appendChild(document.createTextNode(age))
    emailShow.appendChild(document.createTextNode(email))
    stateShow.appendChild(document.createTextNode(state))
    genderShow.appendChild(document.createTextNode(gender))
}
del.addEventListener("click",function(){
    userAvatar.textContent = ""
    localStorage.removeItem("userName")
    localStorage.removeItem("userState")
    localStorage.removeItem("userAge")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userGender")
    localStorage.removeItem("userPassword")
    dataShow.classList.toggle("hide")
    form.classList.toggle("hide")
})




