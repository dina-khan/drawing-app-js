function squareShape(){
    this.name = "Square";
    this.icon = "assets/shapes/Square.png";
        
    var startMouseX = -1;
	var startMouseY = -1;
	var drawing = false;
    
    this.draw = function(){
   
        if(mouseIsPressed)
            {
            if(startMouseX == -1)
                {
                    startMouseX = mouseX;
                    startMouseY = mouseY;
                    drawing = true;
                    loadPixels();
                }   
            else
                {
                    updatePixels();//updates the value of pixels from the pixels array
                    
                     /*my original drawing code*/
                    
                    //setting the height equal to width
                    rect(startMouseX, startMouseY,mouseX-startMouseX,mouseX-startMouseX);
                     /*end of my original drawing code*/
		        }
            }
//        
//            
            
//
		else if(drawing){
			drawing = false;
			startMouseX = -1;
			startMouseY = -1;
		}
};  
    }