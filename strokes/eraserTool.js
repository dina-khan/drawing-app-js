//this function is adapted from the pencil tool (originally the freehand tool)
function EraserTool(){
	this.icon = "assets/strokes/eraser.png";//image from https://www.canva.com/
	this.name = "eraser";

	var previousMouseX = -1;
	var previousMouseY = -1;
    
	this.draw = function () {
		if(mouseIsPressed) {
			if (previousMouseX == -1) {
				previousMouseX = mouseX;
				previousMouseY = mouseY;
			}
			else{
                push();
                    /*start of my original drawing code*/
                    //setting stroke colour to the colour input value for the eraser colour
                    stroke(document.getElementById("eraserColour").value);
                    /*end of my original drawing code*/
                    line(previousMouseX, previousMouseY, mouseX, mouseY);
                pop();
                
                loadPixels();
				previousMouseX = mouseX;
				previousMouseY = mouseY;
			}
		}
		else{
			previousMouseX = -1;
			previousMouseY = -1;
		}  
	};
}
