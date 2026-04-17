function submitForm(){
    var userName =  document.getElementById("userName")
    var password =  document.getElementById("password")
    var storage = JSON.parse(localStorage.getItem("data"))
    if(!storage){
        storage = [];
    }
    var datar = {
        userName : userName.value,
        password: password.value,
    };
    storage.push(datar);
    localStorage.setItem("data", JSON.stringify(storage))
}
