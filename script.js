var main =document.querySelector('#main')


main.addEventListener("mousemove", (dets)=>{
  console.log(dets.pageX)
})

window.addEventListener("focus", () => console.log("FOCUSED"));
window.addEventListener("blur", () => console.log("BLURRED"));
