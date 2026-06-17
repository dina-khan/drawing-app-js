function circleShape(){
    this.name = "Circle";
    this.icon = "assets/shapes/Circle.png";
        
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
                ellipse(startMouseX,startMouseY,
                        2*dist(mouseX,mouseY,startMouseX,startMouseY));
                /*end of my original drawing code*/ 
			}
		}

		else if(drawing){
			drawing = false;
			startMouseX = -1;
			startMouseY = -1;
		} 
        
    };        
}