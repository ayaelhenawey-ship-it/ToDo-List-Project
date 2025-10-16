
function registerUser() {
    var users = JSON.parse(localStorage.getItem("users"));
    if (!users) users = [];

    var username = document.getElementById("username").value;
    var firstName = document.getElementById("firstName").value;
    var lastName = document.getElementById("lastName").value;
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;
    var phone = document.getElementById("phone").value;

    if (username === "" || firstName === "" || lastName === "" || password === "" || confirmPassword === "" || phone === "") {
        alert("من فضلك املأ كل الخانات!");
        return;
    }

    
    var hasUpper = false;
    var hasLower = false;
    var hasNumber = false;
    var hasInvalid = false;
    for (var i = 0; i < username.length; i++) {
        var ch = username.charAt(i);
        if (ch >= "A" && ch <= "Z") hasUpper = true;
        else if (ch >= "a" && ch <= "z") hasLower = true;
        else if (ch >= "0" && ch <= "9") hasNumber = true;
        else hasInvalid = true;
    }
    if (!hasUpper || !hasLower || !hasNumber || hasInvalid) {
        alert("اسم المستخدم لازم يحتوي على حروف كبيرة وصغيرة وأرقام فقط بدون رموز!");
        return;
    }

    
    var hasPassUpper = false;
    var hasPassNum = false;
    var hasSymbol = false;
    for (var i = 0; i < password.length; i++) {
        var c = password.charAt(i);
        if (c >= "A" && c <= "Z") hasPassUpper = true;
        else if (c >= "0" && c <= "9") hasPassNum = true;
        else if (!(c >= "a" && c <= "z")) hasSymbol = true;
    }
    if (!hasPassUpper || !hasPassNum || !hasSymbol) {
        alert("كلمة السر لازم تحتوي على حرف كبير، رقم، ورمز مميز!");
        return;
    }

    if (password !== confirmPassword) {
        alert("كلمة السر غير متطابقة!");
        return;
    }

    if (phone.length !== 11) {
        alert("رقم الهاتف لازم يكون 11 رقم!");
        return;
    }
    for (var j = 0; j < phone.length; j++) {
        var d = phone.charAt(j);
        if (d < "0" || d > "9") {
            alert("رقم الهاتف لازم يحتوي على أرقام فقط!");
            return;
        }
    }

    for (var k = 0; k < users.length; k++) {
        if (users[k].username === username) {
            alert("اسم المستخدم موجود بالفعل!");
            return;
        }
    }

    users.push({
        username: username,
        firstName: firstName,
        lastName: lastName,
        password: password,
        phone: phone
    });
    localStorage.setItem("users", JSON.stringify(users));
    alert("تم التسجيل بنجاح ✅");
    window.location.href = "TODO-LIST-login.html";
}

var users = JSON.parse(localStorage.getItem("users"));
if (!users) users = [];

function loginUser() {
    var username = document.getElementById("login-username").value;
    var password = document.getElementById("login-password").value;

    if (username === "" || password === "") {
        alert("من فضلك املأ كل الخانات!");
        return;
    }

    var found = false;
    for (var i = 0; i < users.length; i++) {
        if (users[i].username === username && users[i].password === password) {
            found = true;
            break;
        }
    }

    if (found) {
        alert("تم تسجيل الدخول بنجاح ✅");
        localStorage.setItem("loggedInUser", username);
        window.location.href = "TODO-LIST.html";
    } else {
        alert("اسم المستخدم أو كلمة المرور غير صحيحة ❌");
    }
}