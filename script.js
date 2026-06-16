const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const successMessage = document.getElementById("successMessage");

 const loadstudents = () =>{
    const student=JSON.parse(localStorage.getItem(students),[]);
    student.innerHTMl="";
    student.foreach(({name,email,mobile},index)=>{
     studenr.innerHTMl+=
     `<div class="student-card>"
          <h3>name=${name}</h3>
          <p>email=${email}</p>
          <p>mobile=${mobile}</p>
      </div>`;
    })
 };
 loadstudents()

 form.addEventListener("submit" ,(e)=>{
  e.preventDefault();
  let name=document.getElementById("name").value.trim();
  let name=document.getElementById("mail").value.trim();
  let name=document.getElementById("password").value.trim();
  let name=document.getElementById("mobile").value.trim();

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("mobileError").textContent = "";
    successMessage.textContent = "";

    let isValid=true;
    if(name===""){
        document.getElementById("nameError").textContent="name is requried";
        isValid=false;
    }
    const emailPattern =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        document.getElementById("emailError").textContent ="Invalid Email";
        isValid = false;
    }
    if(password.length < 6){
        document.getElementById("passwordError").textContent ="Password must be at least 6 characters";
        isValid = false;
    }
    const mobilePattern = /^[0-9]{10}$/;

    if(!mobilePattern.test(mobile)){
        document.getElementById("mobileError").textContent =
        "Enter valid 10-digit mobile number";
        isValid = false;
    }
  if(isValid){
    const student={
        name,
        mail,
        mobile,
        password
    };
    const student=JSON.parse(localStorage.getItem(student)) ||  [];
    students.push(student)
    localStorage.getItem("student" ,JSON.stringify(students));
    successMessage.textContent =`${name} Registered Successfully`;

    form.reset();

    loadStudents();
  }
 })