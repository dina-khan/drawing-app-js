//Displays and handles the colour palette.
function ColourPalette() {
    //A list of web colour hex codes
    //Initially, this array contains the basic colours.
	this.colours = ["#000000", "#c0c0c0", "#808080", "#ffffff", "#800000", "#fe0000", "#800080",
		"#ffa500", "#ffc0cb", "#ff00ff", "#008000", "#00ff00", "#808000", "#ffff00", "#000080",
		"#0000ff", "#008080", "#00ffff"];//I changed the basic colour strings in this array to their corresponding hex colour codes to maintain consistency with the custom colours, because input values from the colour picker are hex codes.
    
	//Initializing the selected colour to black.
	this.selectedColour = "#000000";
    
    var self = this;
    ////////////// START OF MY ORIGINAL CODE //////////////

    //Initially, all 12 custom colour swatches are empty.
    //Number of empty swatches in the custom colour palette. 
    var emptyColourNumber=12;
    
    //Event handler for when the user clicks on the button to add a custom colour
    select("#addCustomColour").mouseClicked(function addCustomColour(){   
        //storing the input colour
        var inputColour = document.getElementById("customColour").value;
         
        //This loop traverses the colours array, checking if the input colour is already present.
        for (var j = 0; j < self.colours.length; j++){        
            if(self.colours[j]==inputColour){   
                //This variable is set to true if the input colour is already present in the colours array.
                var present = true;
                //Alerting the user that the colour is already present.
                alert("This colour is already present! Click on the palette to add another colour.");
            }  
        }
        
        //This conditional checks if the colour #ff0000 reserved for the scissors tool is selected. The scissors colour is distinct from drawing colours, to enable correct detection of the area traced by the scissors.
        if (inputColour == "#ff0000"){
            //If the scissors colour is selected, it is changed to a similar colour.
             inputColour = "#fd0000";
        }
        
        //This conditional adds the input colour to the palette if it is not already present.
        if (!present){
            //If there is an empty colour swatch, the last empty swatch must be removed before adding a custom colour swatch to replace it
            if(emptyColourNumber>0){ 
                //removing the colour swatch element for the last empty swatch
                document.getElementById("emptySwatch" + emptyColourNumber).remove();
                //decrementing the number of empty swatches by 1.
                emptyColourNumber-=1;
                }
            
            //If the colour palette is full, the first custom colour is removed. All other custom colours shift backwards, to make space for the input colour.
            else {
                //There are 18 basic colours, so the first custom colour is at the index 18 in the colours array
                //oldColour stores the first custom colour
                var oldColour = document.getElementById(self.colours[18] + "Swatch");
                //removing the element for the first custom colour swatch
                oldColour.remove(); 
                //Removing the last colour from the colours array
                self.colours.pop();
            }
            
            //adding the input colour to the colours array 
            self.colours.push(inputColour);
            
            ////////////// END OF MY ORIGINAL CODE //////////////
         
            ////////////// START OF CODE ADAPTED FROM THE LOADCOLOURS FUNCTION //////////////
            
            /* I adapted this code to create an element for the custom swatch */
            
            //the custom colour is at the last index i in the colours array
            var i = self.colours.length-1;
         	var colourID = self.colours[i] + "Swatch";

			var colourSwatch = createDiv()
			colourSwatch.class('colourSwatches');
			colourSwatch.id(colourID);

            //using p5.dom to add the swatch to the custom palette
			select(".customPalette ").child(colourSwatch);
			select("#" + colourID).style("background-color", self.colours[i]);
			colourSwatch.mouseClicked(colourClick);
            
            ////////////// END OF CODE ADAPTED FROM THE LOADCOLOURS FUNCTION //////////////
        }
    });
    
	var colourClick = function() {
		//remove the old border
		var current = select("#" + self.selectedColour + "Swatch");
		current.style("border", "thick ridge #ebc9bb");

		//get the new colour from the id of the clicked element
		var c = this.id().split("Swatch")[0];

		//set the selected colour and fill and stroke
		self.selectedColour = c;
		fill(c);
		stroke(c);

		//add a new border to the selected colour
        this.style("border", "thick ridge #b47a64");
	}

	//load in the colours
	this.loadColours = function() {
        
		fill(this.colours[0]);
		stroke(this.colours[0]);

		//for each colour create a new div in the html for the colourSwatches
		for (var i = 0; i < this.colours.length; i++) {
			var colourID = this.colours[i] + "Swatch";

			//using p5.dom add the swatch to the palette and set its background colour
			//to be the colour value.
			var colourSwatch = createDiv()
			colourSwatch.class('colourSwatches');
			colourSwatch.id(colourID);

			select(".basicPalette").child(colourSwatch);
			select("#" + colourID).style("background-color", this.colours[i]);
			colourSwatch.mouseClicked(colourClick)
		}
        
         ////////////// START OF CODE ADAPTED FROM THE LOADCOLOURS FUNCTION //////////////
        
        //I adapted this code to add 12 empty colour swatches to the custom palette
        for (var i = 12; i > 0; i--) {
            var colourSwatch = createDiv()
			colourSwatch.class('colourSwatches');
            //using the variable i to keep track of the position of the empty swatch
            colourSwatch.id("emptySwatch"+i);
			select(".customPalette").child(colourSwatch);
			colourSwatch.style("background-color", "#ebc9bb");
        }
        
        ////////////// END OF CODE ADAPTED FROM THE LOADCOLOURS FUNCTION //////////////
        
        select(".colourSwatches").style("border", "thick ridge #b47a64");
	};
    
	this.loadColours(); 
}