
const today=new Date();
console.log(today)
const today_date=today.toDateString();
document.getElementById("time").innerText=today_date;

const buttons=document.querySelectorAll(".btn-complete");
for(const btn of buttons){
    btn.addEventListener("click",function(event){
    const task_number=document.getElementById("task-number").innerText;
    const con_task_number=parseInt(task_number)
    const total_number=document.getElementById("total-number").innerText;
    const con_total_number=parseInt(total_number)
   const new_task_number=con_task_number-1;
   const new_total_number=con_total_number+1
   document.getElementById("task-number").innerText=new_task_number;
   document.getElementById("total-number").innerText=new_total_number;
   const parentCard = this.closest(".card")
   const tasktitle = parentCard.querySelector(".card-title").innerText;
  const container=document.getElementById("activity-task");
  const task_para=document.createElement("p");
  task_para.classList.add("bg-[#F4F7FF]", "p-2", "rounded-md", "mt-2");
  task_para.innerText=`
  taskcomlpleted ${tasktitle} at ${new Date().toLocaleTimeString()}`
  container.appendChild(task_para);
  this.disabled = true;
    this.classList.add("bg-gray-300"); 
    this.classList.remove("btn-primary")


    alert("Board Updated Successfully");
    if (new_task_number === 0) {
            alert("Congrats!!! You have completed all the current task");
        }
    
});
 }

 document.getElementById("btn-clear").addEventListener("click",function(event){
    document.getElementById("activity-task").innerHTML="";

 })

document.getElementById("btn-theme").addEventListener("click",function(){
    const randomred=Math.floor(Math.random()*256);
    const randomgreen=Math.floor(Math.random()*256);
    const randomblue=Math.floor(Math.random()*256);
    const new_color=`rgb(${randomred},${randomgreen},${randomblue})`
    console.log(new_color)
    document.body.style.backgroundColor=new_color

 })