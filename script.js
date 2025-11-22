var main =document.querySelector('#main')
var cursor = document.querySelector('#cursor')

main.addEventListener("mousemove", (dets)=>{
  // console.log(dets)
cursor.style.left = dets.x + "px"
cursor.style.top = dets.y + "px"

cursor.style.transform = "translate(-50%, -50%)"

})

