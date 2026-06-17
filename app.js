const form=document.querySelector("form");
const input=document.querySelector("input");
const select=document.querySelector("select");
const rest=document.querySelector(".rest-div");
let users=[];
function delFunc(){

}
form.addEventListener("submit",(event)=>{
    rest.innerHTML="";
    event.preventDefault();
    let title=input.value;
    //IN THIS input.value will give the value written given by the user in the inout field but input.getAttribute will give the value of the attribute of the input tag.
    let desc=select.value;
    users.push({title,desc})
    users.forEach((x,idx)=>{
        rest.innerHTML+=`<div class="card">
            <p>Id:-${idx+1}</p>
            <p>Data-status:-${x.title}</p>
            <p>Data-category:-${x.desc}</p>
            <div class="card-btns">
                <button class="edit">Edit</button>
                <button class="complete">Complete</button>
                <button>Delete</button>
            </div>
        </div>`
    });

    
});

const eventDelegate=document.querySelector(".rest-div");
eventDelegate.addEventListener("click",(event)=>{
    if(event.target.tagName==="BUTTON" && event.target.textContent.trim()==="Delete"){
        console.dir(event.target.parentElement.parentElement)
        let tit=event.target.closest(".card").textContent.trim().split("\n")[1].trim().split(":-")[1].trim();
        console.log(tit);
        event.target.parentElement.parentElement.remove();
        users=users.filter(x=>x.title !=tit);
    
    }
    if(event.target.tagName=="BUTTON" && event.target.textContent.trim()=="Complete"){
        console.dir(event.target.parentElement.parentElement)
        let tit=event.target.closest(".card").textContent.trim().split("\n")[1].trim().split(":-")[1].trim();
        console.log(tit);
        event.target.parentElement.parentElement.remove();
        users=users.filter(x=>x.title !=tit);
    }
    if(event.target.tagName=="BUTTON" && event.target.textContent.trim()=="Edit"){
        let idx=event.target.closest(".card").textContent.trim().split("\n")[0].trim().split(":-")[1].trim();
        console.log(idx);
        let title=event.target.closest(".card").textContent.trim().split("\n")[1].trim().split(":-")[1].trim();
        let desc=event.target.closest(".card").textContent.trim().split("\n")[2].trim().split(":-")[1].trim();
        console.log(idx,title, desc);
        let cIdx = users.findIndex(
                user => user.title === title && user.desc === desc
        );
        let newTitle=prompt("Enter new title:");
        let newDesc=prompt("Enter new description:");
        users[cIdx]={title:newTitle,desc:newDesc};
        event.target.parentElement.parentElement.innerHTML=`
            <p>Id:-${idx}</p>
            <p>Data-status:-${newTitle}</p>
            <p>Data-category:-${newDesc}</p>
            <div class="card-btns">
                <button class="edit">Edit</button>
                <button class="complete">Complete</button>
                <button>Delete</button>
            </div>
        `
    }
})