// toggle function

function contentTogle(id) {
  const togleItems = document.getElementsByClassName("tab_content");
  for (let item of togleItems) {
    item.style.display = "none"
  }

  document.getElementById(id).style.display= "flex"
}




window.addEventListener("DOMContentLoaded",function(){
    contentTogle("Discovery_content")
})


// tab content btn listiner 
document.getElementById("Discovery_btn").addEventListener("click", function () {
     contentTogle("Discovery_content")
});
document.getElementById("UX_Design_btn").addEventListener("click", function () {
     contentTogle("ux_content")
});
document.getElementById("Development_btn").addEventListener("click", function () {
     contentTogle("development_content")
});
document.getElementById("Testing_btn").addEventListener("click", function () {
     contentTogle("testing_content")
});
