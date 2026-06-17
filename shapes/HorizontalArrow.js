function horizontalArrowShape(){
    this.name = "Right";
    this.icon = "assets/shapes/Right.png";
        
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
				rect(startMouseX,startMouseY,mouseX-startMouseX,mouseY-startMouseY);
                
                //arrowhead
                triangle(mouseX,
                         mouseY+(mouseY-startMouseY)/2,
                        mouseX,
                        startMouseY-(mouseY-startMouseY)/2,
                         mouseX+(mouseX-startMouseX)/2,mouseY-(mouseY-startMouseY)/2
                        )
                 /*end of my original drawing code*/
			}
		}

		else if(drawing){
			drawing = false;
			startMouseX = -1;
			startMouseY = -1;
		} };  
        
    }