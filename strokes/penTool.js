//This function is inspired by the pencil tool (originally the freehand tool),
//but I adapted it so that fountain pen strokes are drawn instead of pencil strokes
function penTool(){
	this.icon = "assets/strokes/pen.png";//image from microsoft word icons
	this.name = "pen";

	var previousMouseX = -1;
	var previousMouseY = -1;

	this.draw = function(){
        //storing thickness value from the user input range
        var thickness = document.getElementById("thickness").value;
        strokeWeight(thickness);
        
		if(mouseIsPressed){
			//check if they previousX and Y are -1. set them to the current
			//mouse X and Y if they are.
			if (previousMouseX == -1){
				previousMouseX = mouseX;
				previousMouseY = mouseY;
			}
			else {
                /*my original drawing code*/
                
                //the starting points of five lines form a diagonal,
                //creating the effect of a fountain pen
                for(var i = 0; i <=2; i+=0.5) {
                    line(previousMouseX+i*thickness, previousMouseY-i*thickness, 
                     mouseX+i*thickness, mouseY-i*thickness);
                }
                /*end of my original drawing code*/
                
                previousMouseX = mouseX;
                previousMouseY = mouseY;
			}
		}
        
		else {
			previousMouseX = -1;
			previousMouseY = -1;
		}
	};  
}