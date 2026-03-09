// Compare button click -> scroll to quote section
function startCompare(){

  const section = document.getElementById("compare");

  if(section){
    section.scrollIntoView({
      behavior: "smooth"
    });
  }

}


// Quote request function
function getQuote(){

  const vehicle = document.getElementById("vehicle").value;
  const mobile = document.getElementById("mobile").value;

  if(vehicle === "" || mobile === ""){
    alert("Please enter vehicle number and mobile number");
    return;
  }

  alert("Thank you! Your quote request has been submitted. Our Novexa advisor will contact you shortly.");

}


// Example contact function (future use)
function contactForm(){

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if(name === "" || phone === ""){
    alert("Please fill all details");
    return;
  }

  alert("Thanks for contacting Novexa!");

}
