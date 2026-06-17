function diamondShape(){
    this.name = "Diamond";
    this.icon = "assets/shapes/diamond.png";
        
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
                beginShape();
                    vertex(startMouseX,startMouseY);
                    vertex(mouseX,startMouseY+(mouseY-startMouseY)/2);
                    vertex(startMouseX,mouseY);
                    vertex(startMouseX-(mouseX-startMouseX),startMouseY+(mouseY-startMouseY)/2);
                endShape(CLOSE);
                 /*end of my original drawing code*/ 
			}
		}

		else if(drawing){
			drawing = false;
			startMouseX = -1;
			startMouseY = -1;
		} };  
        
    }