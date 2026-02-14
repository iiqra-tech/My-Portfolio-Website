document.addEventListener("DOMContentLoaded", function(){
    let MenuIcon = document.getElementById("menuicon");
     let nav = document.querySelector(".nav");
     let overlay = document.querySelector(".overlay");


   MenuIcon.addEventListener("click", ()=>{
        nav.classList.toggle("active");
         overlay.classList.toggle("active");
    });
   let form = document.getElementById("form-container");
   
    // contact
    form.addEventListener("submit",()=>{

   let name = document.getElementById("fname").value.trim();
   let email = document.getElementById("email").value.trim();
   let subject = document.getElementById("subject").value.trim();
   let bio = document.getElementById("bio").value.trim();


      if(name === "" || email === "" || subject === "" || bio === ""){
        alert("plase fill all field")
      }
      else{
        alert("form submit sucessfully")
        form.reset(); 
      }
    })
})