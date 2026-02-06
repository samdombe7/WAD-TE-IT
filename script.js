document.getElementById("regform").addEventListener("submit",function(e){
  e.preventDefault();

  let name=document.getElementById("name").value;
  let email=document.getElementById("email").value; 
  let contact=document.getElementById("contact").value;
  let password=document.getElementById("password").value;

  let customerData={
    Name: name,
    Email: email,
    Contact :contact,
    Password:password
  };
  let customer=JSON.parse(localStorage.getItem("customer"))||[];

  let xhr=new XMLHttpRequest();
  xhr.open("POST","dummyURL",true);
  xhr.setRequestHeader("Content-Type","application/json");

  xhr.onload=function(){
    customer.push(customerData);
    localStorage.setItem("customer",JSON.stringify(customer));
    window.open("List.html","_blank");
  };
  xhr.send(JSON.stringify(customerData))
});
