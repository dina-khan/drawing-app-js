function squircleShape(){
    this.name = "Squircle";
    this.icon = "assets/shapes/squircle.png";
        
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
                
                 /*my original drawing code*/
                
				updatePixels();//updates the value of pixels from the pixels array
                
                //if the user drags the mouse downwards
                if(mouseY>startMouseY)
                {
                    rect(startMouseX,startMouseY,mouseX-startMouseX,mouseY-startMouseY);
                    
                    //edges
                    arc(startMouseX,startMouseY+(mouseY-startMouseY)/4,(startMouseX-mouseX)/3,(mouseY-startMouseY)/2,PI,PI/2);//top left
                    
                    arc(mouseX,startMouseY+(mouseY-startMouseY)/4,(startMouseX-mouseX)/3,(mouseY-startMouseY)/2,PI/2,0);//top right
                    
                    arc(mouseX,mouseY-(mouseY-startMouseY)/4,(startMouseX-mouseX)/3,(mouseY-startMouseY)/2,0,3*PI/2);//bottom right
                    
                    arc(startMouseX,mouseY-(mouseY-startMouseY)/4,(startMouseX-mouseX)/3,(mouseY-startMouseY)/2,3*PI/2,PI);//bottom left
                    
                    //rectangles to cover area between edges
                    rect(mouseX,mouseY+(startMouseY-mouseY)/4,(mouseX-startMouseX)/6,(startMouseY-mouseY)/2);
                    rect(startMouseX-(mouseX-startMouseX)/6,mouseY+(startMouseY-mouseY)/4,(mouseX-startMouseX)/6,(startMouseY-mouseY)/2);
                }
                
                //if the user drags the mouse upwards
                else 
                {
                    rect(startMouseX,startMouseY,mouseX-startMouseX,mouseY-startMouseY);
                    
                    //edges
                    arc(startMouseX,mouseY+(startMouseY-mouseY)/4,(mouseX-startMouseX)/3,(startMouseY-mouseY)/2,PI,3*PI/2);//top left
                    
                    arc(startMouseX,startMouseY-(startMouseY-mouseY)/4,(mouseX-startMouseX)/3,(startMouseY-mouseY)/2,PI/2,PI);//bottom left
                    
                    arc(mouseX,startMouseY-(startMouseY-mouseY)/4,(mouseX-startMouseX)/3,(startMouseY-mouseY)/2,0,PI/2);//bottom right
                    
                    arc(mouseX,mouseY+(startMouseY-mouseY)/4,(mouseX-startMouseX)/3,(startMouseY-mouseY)/2,3*PI/2,0);//top right
                    
                    //rectangles to cover area between edges
                    rect(mouseX,mouseY+(startMouseY-mouseY)/4,(mouseX-startMouseX)/6,(startMouseY-mouseY)/2);
                    rect(startMouseX-(mouseX-startMouseX)/6,mouseY+(startMouseY-mouseY)/4,(mouseX-startMouseX)/6,(startMouseY-mouseY)/2);//top right                   
                }
                /*end of my original drawing code*/
			}
		}

		else if(drawing){
			drawing = false;
			startMouseX = -1;
			startMouseY = -1;
		} };  
        
    }