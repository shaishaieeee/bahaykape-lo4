document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value.trim();
  var mobile = document.getElementById("mobile").value.trim();
  var item = document.getElementById("item").value.trim();
  var qty = parseInt(document.getElementById("qty").value, 10);
  var ok = true;

  if (name === "") {
    document.getElementById("nameError").textContent = "Please enter your name.";
    ok = false;
  }
   else {
    document.getElementById("nameError").textContent = " ";
  }


  if (!/^[0-9]{11}$/.test(mobile)) {
    document.getElementById("mobileError").textContent = "Please enter a valid 11-digit mobile number. Numbers only.";
    ok = false;
  }
  else {
    document.getElementById("mobileError").textContent = " ";
  }

  if (isNaN(qty) || qty < 1) {
    document.getElementById("qtyError").textContent = "Quantity must be at least 1.";
    ok = false;
  }
  else {
    document.getElementById("qtyError").textContent = " ";
  }

  if (ok) {
    document.getElementById("result").textContent = "Thank you, " + name + "! Your order is received.\n"+
    "Item: " + item +
    "\n Quantity: " + qty +
    "\n Total Price: PHP 500";
  }
});
