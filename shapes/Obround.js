function obroundShape(){
    this.name = "Obround";
    this.icon = "assets/shapes/obround.png";
        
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
                //if the user drags the mouse downwards
                if(mouseY>startMouseY)
                {
                    rect(startMouseX,startMouseY,
                         mouseX-startMouseX,
                         mouseY-startMouseY);
                    
                    arc(startMouseX,startMouseY+(mouseY-startMouseY)/2,
                        (mouseX-startMouseX)/2,mouseY-startMouseY,PI/2,3*PI/2);
                    
                    arc(mouseX,startMouseY+(mouseY-startMouseY)/2,
                        (mouseX-startMouseX)/2,mouseY-startMouseY,3*PI/2,PI/2);
                }
                //if the user drags the mouse upwards
                else 
                {
                    rect(startMouseX,startMouseY,
                         mouseX-startMouseX,
                         mouseY-startMouseY);
                    
                    arc(startMouseX,startMouseY-(startMouseY-mouseY)/2,
                        (mouseX-startMouseX)/2,startMouseY-mouseY,PI/2,3*PI/2);
                    
                    arc(mouseX,startMouseY-(startMouseY-mouseY)/2,
                        (mouseX-startMouseX)/2,startMouseY-mouseY,3*PI/2,PI/2);
                }
                /*my original drawing code*/
			}
		}

		else if(drawing){
			drawing = false;
			startMouseX = -1;
			startMouseY = -1;
		} };  
        
    }