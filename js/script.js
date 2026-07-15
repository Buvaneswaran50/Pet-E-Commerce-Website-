fetch("../js/text.json")
.then(res => res.json())
.then (data => {
    var getValue = document.getElementById("get");
    getValue.innerText=data[0].get;
    var getValue = document.getElementById("para");
    getValue.innerText=data[0].para;
    })

var btns = document.querySelectorAll(".btn");

btns.forEach(function(btn){

    btn.addEventListener("click", function(){

        // Reset all buttons
        btns.forEach(function(item){
            item.style.backgroundColor = "#6333cc";
            item.style.color = "white";
        });

        // Activate clicked button
        btn.style.backgroundColor = "white";
        btn.style.color = "#6333cc";

    });

});