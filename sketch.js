//global variables that will store the toolbox colour palette
//and the helper functions
var toolbox = null;
var colourP = null;
var helpers = null;

//global variables used to implement undo and redo
var undoArray = [];//stores image data for previous and current drawing states
var redoArray = [];//stores image data for the next drawing states
var drawingStateIndex = -1;//stores the position of the drawing state
//initializing drawingStateIndex to -1 to indicate that no drawing state exists in the beginning.

//global variable to store the pixel density
var p;//p is used in the bucket fill tool, scissors tool, magic select tool, and helper functions.

//global variables to store the canvas element and drawing context
var canvas;
var context;

function setup() {
    //storing the pixel density in a variable 'p'. 
    p=pixelDensity();
    
	//create a canvas to fill the content div from index.html
	canvasContainer = select('#content');
    
	var c = createCanvas(canvasContainer.size().width, canvasContainer.size().height);
	c.parent("content");
	c.id("canvas");
    
    canvas = document.getElementById("canvas"); 
    context = canvas.getContext('2d');
	//create helper functions and the colour palette
	helpers = new HelperFunctions();
	colourP = new ColourPalette();
    
	//create a toolbox for storing the tools
	toolbox = new Toolbox();

	//add the tools to the toolbox.
    toolbox.addTool(new freehandTool());
    toolbox.addTool(new shapesTool());
    toolbox.addTool(new bucketTool());
    toolbox.addTool(new editableTool());
	toolbox.addTool(new sprayCanTool());
	toolbox.addTool(new mirrorDrawTool());	
	toolbox.addTool(new imageUploadTool());
	toolbox.addTool(new textUploadTool()); 
    toolbox.addTool(new magicSelectTool());
    toolbox.addTool(new scissorsTool());
    
    background(255);
}

function draw() {
	//call the draw function from the selected tool.
	//hasOwnProperty is a javascript function that tests
	//if an object contains a particular method or property
	//if there isn't a draw method the app will alert the user
    if (toolbox.selectedTool.hasOwnProperty("draw")) {
		toolbox.selectedTool.draw();
	} 
    else {
		alert("it doesn't look like your tool has a draw method!");
	}
}