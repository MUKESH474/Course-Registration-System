function showStudents(){
    fetch("http://localhost:8080/courses/enrolled")
    .then((res)=>res.json())
    .then((data)=>{
        const datatable=document.getElementById("studentTable")
        data.forEach((data)=>{
                var row=`<tr>
                <td>${data.id} </td>
                <td>${data.name} </td>
                <td>${data.emailId} </td>
                <td>${data.courseName} </td>
                </tr>`
                datatable.innerHTML+=row;
        });
    })
}