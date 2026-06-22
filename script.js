var addbttn = document.getElementById("add-pop-button")
var popover = document.querySelector(".pop-overlay")
var popbox = document.querySelector(".pop-box")


addbttn.addEventListener("click", function () {
    popover.style.display = "block"
    popbox.style.display = "block"
})


var cancelpop= document.getElementById('can-button')

cancelpop.addEventListener('click',function(e){

    event.preventDefault()
popover.style.display = "none"
    popbox.style.display = "none"

})

var container= document.querySelector(".container")
var addbook=document.querySelector('.pop-book')
var booktitle=document.getElementById('title')
var bookauthor=document.getElementById('author')
var para=document.getElementById('para')

addbook.addEventListener('click',function(e){
    e.preventDefault()

    let div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>
            <h5>${bookauthor.value}</h5>
            <p>${para.value}</p>
            <button onclick="deletebook(event)">Delete</button>`

    container.append(div)
    popover.style.display = "none"
    popbox.style.display = "none"
    booktitle.value=''
    bookauthor.value=''
    para.value=''
})


function deletebook(e){
e.target.parentElement.remove()
}