function fn_ValForm() {
    var sMsg = "";

    var nameEl = document.getElementById("name");
    var emailEl = document.getElementById("email");
    var messageEl = document.getElementById("message");

    var name = nameEl ? nameEl.value : "";
    var email = emailEl ? emailEl.value : "";
    var message = messageEl ? messageEl.value : "";

    var emailPattern = /^[a-z0-9][a-z0-9_\.-]{0,}[a-z0-9]@[a-z0-9][a-z0-9_\.-]{0,}[a-z0-9][\.][a-z0-9]{2,4}$/;

    if (name === "") {
        sMsg += "\n* Anda belum mengisikan nama";
    }
    if (email === "") {
        sMsg += "\n* Anda belum mengisikan email";
    } else if (!emailPattern.test(email)) {
        sMsg += "\n* Format email tidak valid";
    }
    if (message === "") {
        sMsg += "\n* Anda belum mengisikan pesan";
    }

    if (sMsg !== "") {
        alert("Peringatan:\n" + sMsg);
        return false;
    } else {
        return true;
    }
}
