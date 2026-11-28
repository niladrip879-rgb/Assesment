let userName="nil234"
let password=123456
function isChecked(user,pass){
    if(user===userName && pass===password){
        console.log("login successfully")
    }else{
        console.log("wrong username or password")
    }
}
isChecked('nil234',123456)
isChecked('fgh',123)