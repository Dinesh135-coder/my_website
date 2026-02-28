// Select all buttons with class "bio"
let bioButtons = document.querySelectorAll(".bio");

// Loop through each button
bioButtons.forEach(function(button){

    // Add click event
    button.addEventListener("click", function(){

        let panel = this.nextElementSibling;

        if(panel.style.maxHeight){
            panel.style.maxHeight = null;
        }
        else{
            panel.style.maxHeight = panel.scrollHeight + "px";
        }

    });

});