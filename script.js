
let name = document.getElementById("name");
let email = document.getElementById("email");
let pass = document.getElementById("pass");
let bio = document.getElementById("bio");
let btn = document.getElementById("btn");

function check() {

    let valid = true;

    if (name.value == "") {
        document.getElementById("n").innerHTML = "Enter Name";
        valid = false;
    } else {
        document.getElementById("n").innerHTML = "";
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
        document.getElementById("e").innerHTML = "Invalid Email";
        valid = false;
    } else {
        document.getElementById("e").innerHTML = "";
    }

    if (pass.value.length < 6) {
        document.getElementById("p").innerHTML = "Minimum 6 characters";
        valid = false;
    } else {
        document.getElementById("p").innerHTML = "";
    }

    if (bio.value.trim() == "") {
        valid = false;
    }

    btn.disabled = !valid;
}

name.addEventListener("input", check);
email.addEventListener("input", check);
pass.addEventListener("input", check);

bio.addEventListener("input", function() {

    document.getElementById("count").innerHTML =
    bio.value.length + "/200 characters";

    check();
});
