function showCourses(){
    fetch("http://localhost:8080/courses")
    .then((res)=>res.json())
    .then((data)=>{
        const datatable=document.getElementById("coursetable")
        data.forEach((data)=>{
                var row=`<tr>
                <td>${data.courseId} </td>
                <td>${data.courseName} </td>
                <td>${data.trainer} </td>
                <td>${data.durationInWeeks} </td>
                </tr>`
                datatable.innerHTML+=row;
        });
    })
}