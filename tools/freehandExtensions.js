//this function is inspired by the Toolbox() function.
//when the freehand tool is selected from the toolbox, 
//a freehand strokes box is created in the options area 
function freehandTool(){
    this.name = "FreehandExtensions";
    this.icon = "assets/tools/strokes.png";//image from https://www.canva.com/
    
    var self = this;
	this.strokes = [];
	this.selectedStroke = null;
    
    this.unselectTool = function() {
		//clear options
		select(".options").html("");
	};
    
    //creates a freehand strokes box
    this.populateOptions = function () {
        /////// START OF CODE I WROTE MYSELF ///////
        
        //Creating a heading for the strokes box
        var heading = createDiv("<b>Select a drawing stroke</b><hr>");
        heading.parent(options);
        
        /////// END OF CODE I WROTE MYSELF ///////
        
        freehandStrokesBox = new freehandTool();
        
        // The drawing code for each stroke function is
        // inspired from the PencilTool() function,
        // which was originally the freehand tool
        // I adapted the drawing code to each stroke
        
        //Adding strokes to the freehand strokes box
        freehandStrokesBox.addStroke(new PencilTool());
        freehandStrokesBox.addStroke(new EraserTool());
        freehandStrokesBox.addStroke(new highlighterTool());
        freehandStrokesBox.addStroke(new penTool());
       
        /////// START OF CODE I WROTE MYSELF ///////
        
        //creating an input range for stroke weight
        var Thickness = createDiv ("<hr>Thickness<br><input type='range' id='thickness' min='2' max='50' value='3'>");
        Thickness.parent(options);
        
        //creating an input range for the highlighter transparency
        var Transparency = createDiv ("Highlighter opacity<input type = 'range' id='alpha' min = '10' max = '255' value = '50'> ");
        Transparency.parent(options);
        
        //creating a colour input for the eraser colour
        var eraserColour = createDiv("Eraser Colour<br><input type='color' id='eraserColour' value='#ffffff'><hr>")
        eraserColour.parent(options); 
        
        /////// END OF CODE I WROTE MYSELF ///////
    }
    
    this.draw= function(){
        /////// START OF CODE I WROTE MYSELF ///////
        push();
        //setting the stroke weight to the value from the input range
        var thickness = document.getElementById("thickness").value;
        strokeWeight(thickness);
        /////// END OF CODE I WROTE MYSELF ///////
        
        //calling the draw function for the selected stroke
        freehandStrokesBox.selectedStroke.draw();
        pop();
    };

	var strokesItemClick = function() {
		//remove any existing borders
		var strokes = selectAll(".strokesItem");
		for (var i = 0; i < strokes.length; i++) {
			strokes[i].style('border', '0')
		}
		var strokeName = this.id().split("strokesItem")[0];
		self.selectStroke(strokeName);

		//call loadPixels to make sure most recent changes are saved to pixel array
		loadPixels();
	};

	//add a new stroke icon to the html page
	var addStrokeIcon = function(icon, name) {
		var strokesItem = createDiv("<img src='" + icon + "'></div>");
		strokesItem.class('strokesItem')
		strokesItem.id(name + "strokesItem");
		strokesItem.parent(options);
		strokesItem.mouseClicked(strokesItemClick);
	};

	//add a stroke to the strokes array
	this.addStroke = function(stroke) {
		//check that the object shape has an icon and a name
		if (!stroke.hasOwnProperty("icon") || !stroke.hasOwnProperty("name")) {
			alert("make sure your drawing stroke has both a name and an icon");
		}
		this.strokes.push(stroke);
		addStrokeIcon(stroke.icon, stroke.name);
		//if no stroke is selected (ie. none have been added so far)
		//make this stroke the selected one.
		if (this.selectedStroke == null) {
			this.selectStroke(stroke.name);
		}
	};

	this.selectStroke = function(strokeName) {
		//search through the strokes for one that's name matches strokeName
		for (var i = 0; i < this.strokes.length; i++) {
			if (this.strokes[i].name == strokeName) {
				//select the stroke and highlight it
				this.selectedStroke = this.strokes[i];
				select("#" + strokeName + "strokesItem").style("border", "thick solid #b47a64");
			}
		}
	};	
}