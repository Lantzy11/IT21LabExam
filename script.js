function caesarCipher(text, key, encrypt) {

  let result = "";



  for (let i = 0; i < text.length; i++) {

    let ch = text[i];



    // Uppercase letters

    if (ch >= 'A' && ch <= 'Z') {

      let code = ch.charCodeAt(0) - 65;

      code = encrypt

        ? (code + key) % 26

        : (code - key + 26) % 26;



      result += String.fromCharCode(code + 65);

    }



    // Lowercase letters

    else if (ch >= 'a' && ch <= 'z') {

      let code = ch.charCodeAt(0) - 97;

      code = encrypt

        ? (code + key) % 26

        : (code - key + 26) % 26;



      result += String.fromCharCode(code + 97);

    }



    // Numbers, spaces and symbols stay the same

    else {

      result += ch;

    }

  }



  return result;

}



function encryptText() {



  const fullname = document.getElementById("fullname").value.trim();

  const year = document.getElementById("year").value.trim();

  const course = document.getElementById("course").value.trim();

  const key = parseInt(document.getElementById("key").value);



  if (fullname === "" || year === "" || course === "" || isNaN(key)) {

    alert("Please fill in all fields.");

    return;

  }



  if (key < 1 || key > 25) {

    alert("Key must be between 1 and 25.");

    return;

  }



  const plaintext = `${fullname} | ${year} | ${course}`;



  document.getElementById("plaintext").value = plaintext;



  const ciphertext = caesarCipher(plaintext, key, true);



  document.getElementById("result").value = ciphertext;

}



function decryptText() {



  const key = parseInt(document.getElementById("key").value);



  if (isNaN(key) || key < 1 || key > 25) {

    alert("Key must be between 1 and 25.");

    return;

  }



  const ciphertext = document.getElementById("result").value;



  if (ciphertext.trim() === "") {

    alert("Please encrypt a message first.");

    return;

  }



  const plaintext = caesarCipher(ciphertext, key, false);



  document.getElementById("result").value = plaintext;

}