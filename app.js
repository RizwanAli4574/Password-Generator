const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+[]{}|;:,.<>?";


const lengthInput = document.getElementById("length");
const lowercaseCheck = document.getElementById("lowercase");
const uppercaseCheck = document.getElementById("uppercase");
const numbersCheck = document.getElementById("numbers");
const symbolsCheck = document.getElementById("symbols");
const output = document.getElementById("PasswordOutput");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");


function generatePassword(){
    let length = parseInt(lengthInput.value);

    if(isNaN(length) ||  length < 4){
        alert("Password length must be at least 4 characters.")
        lengthInput.value = 4;
        return;
    } 
     if(length > 20){
        alert("Password length cannot be more than 20 characters.")
        lengthInput.value = 20;
        return;
     }

     let characters = "";


  if (lowercaseCheck.checked) characters += lowercaseChars;
  if (uppercaseCheck.checked) characters += uppercaseChars;
  if (numbersCheck.checked) characters += numberChars;
  if (symbolsCheck.checked) characters += symbolChars;

     if (characters === ""){
        output.textContent = "⚠️ Please select at least one option!";
        return;
     }

     let password = "";
     for(let i  = 0; i < length; i++){
        let randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex]
     }

     output.textContent = password;
    }

    function copyPassword(){
        let password = output.textContent
        if ( password && password !== "Your password will appear here" && password !== "⚠️ Please select at least one option!"){
          navigator.clipboard.writeText(password);
         alert("✅ Password copied to clipboard!")
        } else {
            alert("⚠️ Generate a password first!");
        }
          
        }


    generateBtn.addEventListener("click", generatePassword);

    copyBtn.addEventListener("click", copyPassword)
