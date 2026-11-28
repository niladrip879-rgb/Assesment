
function billGenerator(unit){
    if(unit<=0) return
   let bill=null
   if(unit<=100){
    bill=unit*5
   }else if(unit<=200){
    bill=(100*5)+((unit-100)*7)
   }else{
    bill=(100*5)+(100*7)+((unit-200)*10)
   }
   console.log(bill)
}
billGenerator(100)
billGenerator(250)