const studentList=document.querySelectorAll(".students");
studentList.forEach(student=>{
    student.addEventListener("click",()=>{
        studentList.forEach(stu=>stu.classList.remove("selected"));                         
    })})