
//--javascript-file.js--
// Wait until the DOM is loaded (defer in HTML ensures this too)
document.addEventListener("DOMContentLoaded", function() 
{
      // Get the button element by its ID
      const button = document.getElementById("press-me");

      // Add a click event listener
      button.addEventListener("click", function() 
      {
        console.log("Hello, world!");
      });
});