
const addbtn = document.getElementById("addbtn");
const allnote = document.querySelector(".allnote");
const removeallbtn=document.getElementById("removeallbtn");
let data=JSON.parse(localStorage.getItem("notes"))||[];

addbtn.addEventListener("click", ()=>{
    addnote();
})

function displaynote(){
    data.map((singlenote)=>{
       if(singlenote){
         addnote(singlenote);
       }
    })
}

displaynote();

function addnote(note='') {
    let date = new Date().toLocaleString();
    const div = document.createElement("div");
    div.setAttribute("class", "none");
    div.innerHTML = `
   <div class="bothbtn">
                <button id="editbtn">Edit</button>
                <button id="removebtn">Remove</button>
            </div>
            <div>
                <div class="div hidden">hello</div>
                <textarea class="txt"></textarea>
            </div>
            <div class="bottom">
               ${date}
            </div>
   `

    const divbox = div.querySelector(".div");
    const txt = div.querySelector(".txt");

    txt.innerHTML=note;
    divbox.innerHTML =note;

    
    if(note!=""){
        divbox.classList.remove("hidden");
        txt.classList.add("hidden");
    }

    txt.addEventListener("input",(e)=>{
        // console.log(e.target.value);
        updatenote();
    })

    const editbtn = div.querySelector("#editbtn");
    const removebtn = div.querySelector("#removebtn");

    editbtn.addEventListener("click", (e) => {
        divbox.innerHTML =txt.value;
        divbox.classList.toggle("hidden");
        txt.classList.toggle("hidden");
    })

    removebtn.addEventListener("click", () => {
        div.remove();
        updatenote();
    })
    allnote.appendChild(div);
}

function updatenote(){
    const alltxt=document.querySelectorAll("textarea")
    data=[];
    alltxt.forEach(txt=>{
        if(txt.value){
            data.push(txt.value);
        }
    })

    localStorage.setItem("notes",JSON.stringify(data));
}

removeallbtn.addEventListener("click",()=>{
    data=[];
    localStorage.setItem("notes",JSON.stringify(data));
    displaynote();
    allnote.innerHTML="";
});



