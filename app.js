let students = [];

function getGrade(total) {
    if(total >= 270) return "A+";
    if(total >= 240) return "A";
    if(total >= 210) return "B";
    if(total >= 180) return "C";
    return "F";
}

function addStudent() {
    let a = document.getElementById("n1").value;  
    let b = parseInt(document.getElementById("n2").value); 
    let c = parseInt(document.getElementById("n3").value); 
    let d = parseInt(document.getElementById("n4").value); 

    if(a && !isNaN(b) && !isNaN(c) && !isNaN(d)) {
        let total = b + c + d;
        let grade = getGrade(total);
        students.push({name: a, math: b, english: c, science: d, total, grade});
        clearInputs();
        showStudents();
    } else {
        alert("Please Enter Valid Datails !");
    }
}

function clearInputs() {
    document.getElementById("n1").value = "";
    document.getElementById("n2").value = "";
    document.getElementById("n3").value = "";
    document.getElementById("n4").value = "";
}

function showStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    for(let i = 0; i < students.length; i++) {
        let s = students[i];
        table.innerHTML += `
            <tr>
                <td>${i+1}</td>
                <td>${s.name}</td>
                <td>${s.math}</td>
                <td>${s.english}</td>
                <td>${s.science}</td>
                <td>${s.total}</td>
                <td>${s.grade}</td>
                <td>
                    <button onclick="updateStudent(${i})">Update</button>
                    <button onclick="deleteStudent(${i})">Delete</button>
                </td>
            </tr>`;
    }
}

function updateStudent(index) {
    let s = students[index];

    let b = parseInt(prompt("Enter Math marks for " + s.name, s.math));
    let c = parseInt(prompt("Enter English marks for " + s.name, s.english));
    let d = parseInt(prompt("Enter Science marks for " + s.name, s.science));

    if(!isNaN(b) && !isNaN(c) && !isNaN(d)) {
        s.math = b;
        s.english = c;
        s.science = d;
        s.total = b + c + d;
        s.grade = getGrade(s.total);
        showStudents();
    } else {
        alert("Invalid marks!");
    }
}

function deleteStudent(index) {
    if(confirm("Are you sure you want to delete " + students[index].name + "?")) {
        students.splice(index, 1);
        showStudents();
    }
}

document.getElementById("addBtn").addEventListener("click", addStudent);
