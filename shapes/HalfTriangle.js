function halfTriangleShape(){
    this.name = "Halftriangle";
    this.icon = "assets/shapes/Halftriangle.png";
        
    var startMouseX = -1;
	var startMouseY = -1;
	var drawing = false;
    
    this.draw = function(){
   
        if(mouseIsPressed){
			if(startMouseX == -1){
				startMouseX = mouseX;
				startMouseY = mouseY;
				drawing = true;
				loadPixels();
			}

			else{
				updatePixels();//updates the value of pixels from the pixels array
                
                 /*my original drawing code*/
				triangle(startMouseX, startMouseY,startMouseX,mouseY,mouseX,mouseY);
                 /*end of my original drawing code*/
			}
		}

		else if(drawing){
			drawing = false;
			startMouseX = -1;
			startMouseY = -1;
		} };  
        
    }