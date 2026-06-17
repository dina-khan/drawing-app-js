//This function is inspired by the pencil tool(originally the freehand tool),
//and the editable shapes tool, but I adapted it so that highlihgter strokes are drawn 

//Note: For other strokes, I drew lines to connect points.
//However, that would not work for the highlighter tool because the points where
//the lines connect would overlap, and be emphasized more,due to the highlighters transparency.
//To avoid this, I used beginShape() and endShape() functions instead of lines.
function highlighterTool(){
	this.icon = "assets/strokes/highlighter.png";//image from https://icon-icons.com
	this.name = "highlighter";
    
	var previousMouseX = -1;
	var previousMouseY = -1;
    
    //array of objects to store vertices of the stroke
    var vertices = [];

    this.draw = function() {
    	if (mouseIsPressed) {
			//if previous mouse coordinates are -1, 
            //the user started drawing a new stroke
			if (previousMouseX == -1){
				previousMouseX = mouseX;
				previousMouseY = mouseY;
                
                //loading pixel data before new stroke is drawn
                loadPixels();
                //clearing the array of objects vertices when a new stroke begins
                vertices = [];
			}
			//if we already have values for previousX and Y,
            //mouse coordinates are pushed to the vertices array of objects
			else {
                vertices.push ({
                    x:mouseX,
                    y: mouseY
                });
                
				previousMouseX = mouseX;
				previousMouseY = mouseY;
			}
		}
		//if the user releases the mouse
		else{
            //the previous mouse values are set to -1
			previousMouseX = -1;
			previousMouseY = -1;
            
            ////////////////// START OF CODE I WROTE MYSELF //////////////////
            
            //I wrote the following code to add transparency to the stroke style
            
            //To add transparency, I needed to pass four rgba components to stroke()
            //For the alpha component, I got the value of transparency from the user input range
            //For the rgb components of the selected colour, I sliced the fillStyle hex code
            //Additionally, I converted rgba components into integers, so they can be passed to the stroke() function
            
            //stores the hex code for the red colour component of the fill colour
            var redHexCode = context.fillStyle.slice(1,3);
            //returns an integer for red colour component
            var r = parseInt(redHexCode,16);
            
            //stores the hex code for the green colour component of the fill colour
            var greenHexCode = context.fillStyle.slice(3,5);
            //returns an integer for green colour component
            var g = parseInt(greenHexCode,16);
            
            //stores the hex code for the blue colour component of the fill colour
            var blueHexCode = context.fillStyle.slice(5,7);
            //returns an integer for blue colour component
            var b = parseInt(blueHexCode,16);
            
            //stores the integer transparency value from the user input range
            var transparency = document.getElementById("alpha").value;
            //returns an integer for alpha
            var a = parseInt(transparency,10);
            
            push();
                //passing the integer rgba components to stroke()
                stroke(r,g,b,a);
                noFill();
            
                //Updating pixels before drawing the stroke, 
                //so the stroke is drawn over the canvas image saved earlier.
                //Without this step, the stroke would become opaque as 
                //it would be drawn over itself multiple times
                updatePixels(); 
                
                //when the mouse is released, the stroke is drawn
                beginShape();
                    //loop traversing the array of objects vertices,
                    //drawing a shape connecting all the point objects
                    for (var i = 0; i < vertices.length; i++) {
                        vertex(vertices[i].x,vertices[i].y);
                    }
                endShape();
            pop();
            ////////////////// END OF CODE I WROTE MYSELF //////////////////
		}
	};
}