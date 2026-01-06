
//بسم الله
// crud => create read (display) ..... delete

var nameIn = document.getElementById("SiteName")
var urlIn = document.getElementById("SiteUrl")
// json [ {name : .... , url } ] ? 
var sites = []; 

var save = document.getElementsByClassName("save")[0]
var sitesDiv = document.querySelector(".sites") 
var nositesDiv = document.querySelector(".Nosites") 

function validationName(){
    var regexName=/^\w{3,}(\s+\w+)*$/;
    if(regexName.test(nameIn.value)){
        nameIn.classList.add("is-valid")
        nameIn.classList.remove("is-invalid")
        return true
    }else{
        nameIn.classList.add("is-invalid")
        nameIn.classList.remove("is-valid")
        return false
    }
    
    
}
function validationUrl(){
    var regexUrl= /^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/;
    if(regexUrl.test(urlIn.value)){
        urlIn.classList.add("is-valid")
        urlIn.classList.remove("is-invalid")
        return true
    }else{
        urlIn.classList.add("is-invalid")
        urlIn.classList.remove("is-valid")
        return false
    }
}

















function classChange(){
        if(sites.length == 0 ){
            sitesDiv.classList.add("d-none")
            nositesDiv.classList.remove("d-none")
        }else{
            sitesDiv.classList.remove("d-none")
            nositesDiv.classList.add("d-none")
        }
}

function addSite(){
    

        
        if( validationName() && validationUrl() ){

        var name = nameIn.value
        var url = urlIn.value
        var siteObject = {
            name  , 
            url 
        }
        sites.push( siteObject )
        localStorage.setItem("sites" , JSON.stringify(sites) )
        clear()
        display()
        
        classChange()
        }
}


function autoPlay(){

    if(  JSON.parse(localStorage.getItem("sites")).length > 0 ){
        sites = JSON.parse(localStorage.getItem("sites"))
        classChange()
        display()
    }
    
}
autoPlay()












save.addEventListener("click" , addSite)

function clear(){
    nameIn.value = ""
    urlIn.value = ""

    urlIn.classList.remove("is-invalid")
        urlIn.classList.remove("is-valid")
    nameIn.classList.remove("is-invalid")
        nameIn.classList.remove("is-valid")
}


function deleter (index){
    sites.splice(index,1)
    display()
    localStorage.setItem("sites",JSON.stringify(sites))
    classChange()
}













function display(){
    var cartona = ""
    for(var i = 0 ; i < sites.length ; i++){
        cartona+=`<div class="info row d-flex gap-1 justify-content-evenly align-it mb-4 " >
                <p class="text-dark fw-bold fs-5  col-md-2    " >${i+1}</p>
                <p class="text-dark fw-bold fs-5 col-md-3    " >${sites[i].name}</p>
                <button onClick="visit(${i})" class="btn btn-warning  col-md-3 mb-sm-2    " >visit</button>
                <button onClick="deleter(${i})" class="btn btn-danger  col-md-1    " >delete</button>
            </div>`

    }
    sitesDiv.innerHTML = cartona

}
function visit(index){
    window.open(`https://www.${sites[index].url}`,"_blank")
}


















