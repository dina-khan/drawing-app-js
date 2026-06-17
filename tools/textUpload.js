function textUploadTool() {
    this.name = "textUpload";
    this.icon = "assets/tools/text.png";
    
    //this variable keeps track of whether the 
    //user has selected bold/not bold style
    var isBold = false;
    
    this.draw = function() { 
        //////////////// START OF MY ORIGINAL CODE ////////////////
        
        //font stores the font option selected from the list by the user
        var font=document.getElementById("fonts").value;
        textFont(font);
        //size stores the size input by the user from the given range of sizes
        var size=document.getElementById("size").value;
        textSize(size);
        
        //if the user has selected bold
        if(isBold == true) {
            strokeWeight(3);
        }
        //if the user has selected not bold
        else {
            strokeWeight(1);
        }
    
        //adding event listener to call the drawText 
        //function when the user clicks on the canvas
        canvas.addEventListener("click",drawText); 
        
        //////////////// END OF MY ORIGINAL CODE ////////////////
    };
    
    //////////////// START OF MY ORIGINAL CODE ////////////////
    
    //function to display the text input at the mouse position
    //called when the canvas is clicked on
    function drawText() {
        text(document.getElementById("text").value,mouseX,mouseY);
    }
    //////////////// END OF MY ORIGINAL CODE ////////////////
    
    this.unselectTool = function() {
		//clear options
        select(".options").html("");
        
        //////////////// START OF MY ORIGINAL CODE ////////////////
        
        //removing event listener to ensure that 
        //clicking on the canvas does not display text
        //after another tool has been selected
        canvas.removeEventListener("click",drawText);
        
        //////////////// END OF MY ORIGINAL CODE ////////////////
	};
    
    this.populateOptions = function() {
        
        //////////////// START OF MY ORIGINAL CODE ////////////////
        
        strokeWeight(1);
        //isBold keeps track of whether the text is bold or not
        isBold=false; 
        
        //displaying instructions
        var instructions = createDiv("<b>Instructions</b><br>Enter text below, then click on the canvas to position the text on the screen.<br><br>");
        instructions.parent(options);
        
        //creating text input
        var textInput = createDiv("<input type='text' id = 'text' value = 'Enter Text'><hr>");
        textInput.parent(options);
        
        //displaying a heading for the size options
        var sizeHeading = createDiv("Text Size<br>");
        sizeHeading.parent(options);
        
        //creating an input range for the text size
        var Size = createDiv("<input type='range' id='size' min='10' max='100' value='50'><br>");
        Size.parent(options);
        
        //creating a bold button
        var Bold = createDiv("<b>Style</b><br><button id='bold'>Bold</button> <hr>");
        Bold.parent(options);
        
        //event handler function for when the bold button is pressed
        Bold.mousePressed(function () {
            //if the current style is bold
            if(isBold == true) {
                isBold = false;
                //changing the font weight of the bold button to normal
                select("#bold").style("font-weight","normal");
            }
            //if the current style is not bold
            else {
                isBold = true;
                //changing the font weight of the bold button to bold
                select("#bold").style("font-weight","bold");
            }   
        });
        
        //creating a heading for the font options
        var fontHeading = createDiv("<b>Text Font</b><br>");
        fontHeading.parent(options);
        
        //creating a select list of web safe fonts
        var Fonts = createDiv("<select id='fonts'><option value='Arial' style='font-family: Arial, sans-serif;'>Arial</option><option value='Verdana' style=' font-family: Verdana, sans-serif;'>Verdana</option><option value='Tahoma' style='font-family: Tahoma, sans-serif;'>Tahoma</option><option value='Trebuchet MS' style='font-family: Trebuchet MS, sans-serif;'>Trebuchet MS</option><option value='Times New Roman' style='font-family: Times New Roman, serif;'>Times New Roman</option><option value='Georgia' style='font-family: Georgia, serif;'>Georgia</option><option value='Garamond' style='font-family: Garamond, serif;'>Garamond</option><option value='Courier New' style='font-family: Courier New, monospace;'>Courier New</option><option value='Brush Script MT' style='font-family: Brush Script MT, cursive;'>Brush Script MT</option></select>");
        Fonts.parent(options);
        /* I learnt about the html select tag from https://www.w3schools.com/tags/tag_select.asp, and used it to make the list of fonts*/
        /* I took reference from https://www.w3schools.com/cssref/css_websafe_fonts.php to get a list of css web safe fonts */  
        
        //////////////// END OF MY ORIGINAL CODE ////////////////
	};
}