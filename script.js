const API_ALL= "https://phi-lab-server.vercel.app/api/v1/lab/issues"


function login(){
    let user=document.getElementById("username").value
    let pass=document.getElementById("password").value

    if(user==="admin" && pass==="admin123"){

        document.getElementById("loginPage").classList.add("hidden")
        document.getElementById("mainPage").classList.remove("hidden")

        loadIssues("all")
    }else{
        alert("Invalid credentials")
    }
}

async function loadIssues(type) {
    setActiveTab(type)
    document.getElementById("loading").classList.remove("hidden")

    let res=await fetch(API_ALL)
    let data=await res.json()
    let issues=data.data 

   if(type==="open"){
    issues=issues.filter(i=>i.status==="open")
   } 
if(type==="closed"){
    issues=issues.filter(i=>i.status==="closed")
   } 

   displayIssues(issues)

   document.getElementById("loading").classList.add("hidden")

}


function displayIssues(issues){
    let container=document.getElementById("issueContainer")
    container.innerHTML=""

    document.getElementById("issueCount").innerText=issues.length +" Issues"

    issues.forEach(issue=>{
     let border=issue.status==="open"?"border-green-500":"border-purple-500"

     let card=document.createElement("div")

     card.className=` card bg-white shadow border-t-4 ${border} cursor-pointer`

     card.innerHTML= `
     <div class="card-body">

     <h2 class="card-title text-sm">${issue.title}</h2>

     <p class="text-xs text-gray-500">${(issue.description || "").slice(0,80)}...</p>

     <div class="text-xs mt-2 space-y-1">

      <p><b>Status:</b>${issue.status}</p>
      <p><b>Author:</b>${issue.author}</p>
      <p><b>Priority:</b>${issue.priority}</p>
      <p><b>Label:</b>${issue.label}</p>

      </div>
      </div>
     `

     card.onclick=()=>openModal(issue)
     container.appendChild(card)
    })
}

function openModal(issue){
    



    document.getElementById("modalTitle").innerText=issue.title
    document.getElementById("modalDesc").innerText=issue.description
    document.getElementById("modalStatus").innerText=issue.status
    document.getElementById("modalAuthor").innerText=issue.author
    document.getElementById("modalPriority").innerText=issue.priority
    document.getElementById("modalLabel").innerText=issue.label
    document.getElementById("modalDate").innerText=issue.createdAt

    
    document.getElementById("issueModal").showModal()
    

}


async function searchIssues() {
    let text=document.getElementById("searchText").value.trim()
    if(text===""){
        loadIssues("all")
        return
    }

    let res=await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`)
    let data=await res.json()

    displayIssues(data.data)
}


function setActiveTab(type) {
    document.querySelectorAll(".tab").forEach(t=>t.classList.remove("tab-active"))

    if(type==="all")
         document.getElementById("tabAll").classList.add("tab-active")

    if(type==="open") 
        document.getElementById("tabOpen").classList.add("tab-active")

    if(type==="closed")
         document.getElementById("tabClosed").classList.add("tab-active")
}