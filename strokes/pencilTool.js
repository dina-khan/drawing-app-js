//this function was originally the freehand tool in the template
function PencilTool(){
	this.icon = "assets/strokes/freehand.jpg";
	this.name = "pencil";

	var previousMouseX = -1;
	var previousMouseY = -1;

	this.draw = function () {
		//if the mouse is pressed
		if(mouseIsPressed) {  
			//check if they previousX and Y are -1. set them to the current
			//mouse X and Y if they are.
			if (previousMouseX == -1){
				previousMouseX = mouseX;
				previousMouseY = mouseY;
			}
			//if we already have values for previousX and Y we can draw a line from 
			//there to the current mouse location
			else {   
				line(previousMouseX, previousMouseY, mouseX, mouseY);
                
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