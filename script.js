const form = document.querySelector("form");
const email = document.getElementById("mail");
const emailError = document.querySelector("#mail + span.error");

email.addEventListener("input", (event) => {
  if (email.validity.valid) {
    emailError.textContent = ""; // Remove the message content
    emailError.className = "error"; // Removes the `active` class
  } else {
    // If there is still an error, show the correct error
    showError();
  }
});

form.addEventListener("submit", (event) => {
  // if the email field is invalid
  if (!email.validity.valid) {
    // display an appropriate error message
    showError();
    // prevent form submission
    event.preventDefault();
  }

  if (postalCodeField.dataset.validity === "no"){
    event.preventDefault();
  }

  if (passwordField.dataset.validity === "no"){
    event.preventDefault();
  }

  if (recheckPass.dataset.validity === "no"){
    event.preventDefault();
  }

});

function showError() {
  if (email.validity.valueMissing) {
    // If empty
    emailError.textContent = "You need to enter an email address.";
  } else if (email.validity.typeMismatch) {
    // If it's not an email address,
    emailError.textContent = "Entered value needs to be an email address.";
  } else if (email.validity.tooShort) {
    // If the value is too short,
    emailError.textContent = `Email should be at least ${email.minLength} characters; you entered ${email.value.length}.`;
  }
  // Add the `active` class
  emailError.className = "error active";
}

const countrySelect = document.getElementById("country");
const postalCodeField = document.getElementById("postal-code");
const postalError = document.querySelector(".errorPostal");

function checkPostalCode() {
  // For each country, defines the pattern that the postal code has to follow
  const constraints = {
    ch: [
      "^(CH-)?\\d{4}$",
      "Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
    ],
    fr: [
      "^(F-)?\\d{5}$",
      "French postal codes must have exactly 5 digits: e.g. F-75012 or 75012",
    ],
    de: [
      "^(D-)?\\d{5}$",
      "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
    ],
    nl: [
      "^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$",
      "Dutch postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS",
    ],
  };

  // Read the country id
  const country = countrySelect.value;

  // Build the constraint checker
  const constraint = new RegExp(constraints[country][0], "");
  // console.log(constraint);

  // Check it!
  if (constraint.test(postalCodeField.value)) {
    // The postal code follows the constraint, we use the ConstraintAPI to tell it
    // postalCodeField.setCustomValidity("");
    postalCodeField.dataset.validity = "yes";
    postalCodeField.setAttribute("style", "border: 2px solid green; background-color: none");
    postalError.textContent = "";
    postalError.className = "errorPostal";
    postalError.setAttribute("style", "padding: 0;");
  } else {
    // The postal code doesn't follow the constraint, we use the ConstraintAPI to
    // give a message about the format required for this country
    // postalCodeField.setCustomValidity(constraints[country][1]);
    postalCodeField.dataset.validity = "no";
    postalError.textContent = `${constraints[country][1]}`;
    postalError.setAttribute("style", "padding: 0.3em;");
    postalCodeField.setAttribute("style", "border-color: #990000; background-color: #ffdddd;");
  }
}

countrySelect.addEventListener("change", checkPostalCode);
postalCodeField.addEventListener("input", checkPostalCode);

const passwordField = document.getElementById("password");
const passwordError = document.querySelector(".passwordError");
let validatedPassword;

function checkPassword()
{
    const re = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
    // return re.test(passwordField.value);

    if(re.test(passwordField.value)){
      console.log("Password valid!");
      passwordField.dataset.validity = "yes";
      passwordField.setAttribute("style", "border: 2px solid green; background-color: none");
      passwordError.textContent = "";
      passwordError.className = "passwordError";
      passwordError.setAttribute("style", "padding: 0;");
      validatedPassword = passwordField.value;

    }else{
      passwordField.dataset.validity = "no";
      passwordError.textContent = "Please enter 8 minumim password combination of upper and lowercase characters, a symbol and a number.";
      passwordError.setAttribute("style", "padding: 0.3em;");
      passwordField.setAttribute("style", "border-color: #990000; background-color: #ffdddd;");
    }
}

passwordField.addEventListener("input", checkPassword);

const recheckPass = document.getElementById("checkPass");
const checkError = document.querySelector(".errorCheck");

function recheckPassword()
{
  if(recheckPass.value === validatedPassword){
    console.log("Password Match!");
    recheckPass.dataset.validity = "yes";
    recheckPass.setAttribute("style", "border: 2px solid green; background-color: none");
    checkError.textContent = "";
    checkError.className = "errorCheck";
    checkError.setAttribute("style", "padding: 0;");
  }else{
    recheckPass.dataset.validity = "no";
    checkError.textContent = "Password did not match!";
    checkError.setAttribute("style", "padding: 0.3em;");
    recheckPass.setAttribute("style", "border-color: #990000; background-color: #ffdddd;");
  }
}

recheckPass.addEventListener("input", recheckPassword);

