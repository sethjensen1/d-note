function validate_form() {
    if (document.getElementById("paste").value === "") {
        alert("You need to enter a message.");
        return false;
    }
    if (document.getElementById("passphrase").value === "") {
        alert("You need to create a passphrase.");
        return false;
    }
    validate_token(fingerprint);
    return true;
}
