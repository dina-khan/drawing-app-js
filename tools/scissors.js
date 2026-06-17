function scissorsTool(){
	this.icon = "assets/tools/scissors.png";//image from https://www.canva.com/
	this.name = "scissors";
    
    //selectMode values correspond to different functionality modes
    //initialized to 0, the mode in which an area is selected
    var selectMode = 0;
    
    //array of objects for copied points
    //objects contain x and y position properties
    //and rgba colour component properties of the point
    var selectedPoints;
    
    //stores canvas image data before an
    //area to be selected is outlined
    var original;
   
    //keeps track of whether the user has
    //outlined an area to select
    var outlineComplete = false;
    
    //Keeps track of whether the outline 
    //has been closed. 
    var closed = false;
    
    //when the user starts outlining an area,
    //these variables store the coordinates of
    //the start of the outline, which are used
    //for closing the outline.
    var outlineStartX=-1;
    var outlineStartY=-1;
    
    //variables to keep track of the previous 
    //mouse position while outlining an area
    var previousMouseX = -1;
	var previousMouseY = -1;
    
    //keeps track of whether the user has
    //selected an area by double clicking the canvas
    var doubleClick=false;
    
    this.populateOptions = function () {
        //When this tool is selected, the canvas image data is stored.
        original = context.getImageData(0, 0, width * p, height * p);
        //this image data is put on the canvas later to remove the outline of a selected area
        
        //displaying instructions in the options area
        var instructions = createDiv("Step 1: Outline an area to copy <br> <br>Step 2: Click the 'select area' button and <b>double click inside</b> the area to select the area<br> ")
        instructions.parent(options);
        
        //creating a button to select, copy, and end paste
        var selectButton = createButton('select area');
        selectButton.parent(options);
        selectButton.id("selectButton");
        
        //displaying more instructions
        var instructions2 = createDiv("<br>Step 3: Click the 'copy' button and then click anywhere on the canvas to paste<br><br>Step 4: Click the 'end paste' button, and repeat from step 1")
        instructions2.parent(options);
        
        //event handler function for when the select button is pressed
        selectButton.mousePressed (function () {
            if (selectMode == 0) {
                //if the user has not outlined an area, and clicks 'select area',
                //they are alerted that an area must be outlined before selecting it.
                if(outlineComplete == false){
                    alert("You must outline an area before selecting it.");
                }
                //if the user has outlined an area, an alert informs them how to copy the area
                else {
                    alert("First double click inside the area you want to select, then click the 'copy' button")
                    loadPixels();
                    //incrementing selectMode to 1, in which the area is pasted
                    selectMode += 1;
                    //changing the writing on the button from 'select area' to 'copy'
                    selectButton.html("copy");
                }
            }
            else if (selectMode == 1) {
                //if the user has not double clicked the canvas to copy an area, and pressed
                //the 'copy' button, they are alerted to double click an area before copying it
                if(doubleClick==false) {
                    alert("You must double click inside the area before you copy it")
                }
                //if the user has double clicked an area to copy, and clicked the copy button
                else {
                    //the user is informed the area has been copied, and clicking on the canvas will paste it
                    alert("The selected area has been copied! Click anywhere on the canvas to paste.");
                    
                    //setting doubleClick back to false, 
                    //for the next time the user copies an area
                    doubleClick = false;
                    
                    updatePixels();
                    //the original canvas image (before outlining an area) 
                    //is put on the canvas to erase the outline
                    context.putImageData(original,0,0);
                    
                    //incrementing selectMode to 2, the mode in which an area is pasted
                    selectMode += 1;
                    //changing the writing on the button from 'copy' to 'end paste'
                    selectButton.html("end paste");
                }
            }
            else if (selectMode == 2) {
                //setting selectMode back to 0, in which an area is selected
                selectMode = 0;
                //clearing the array of objects containing point properties
                //for the previously selected area.
                selectedPoints = [];
                //changing the writing on the button from 'end paste' to 'select area'
                selectButton.html("select area");
                //the current canvas image data is stored in original,
                //before the user outlines another area.
                original = context.getImageData(0,0,width*p, height*p);
                //removing the event listener which pastes the selected area,
                //as a new area is to be selected
                canvas.removeEventListener ("click",paste);
            }
        });
    };
    
    this.draw = function() { 
         //////////// START OF CODE I WROTE MYSELF, INSPIRED BY THE FREEHAND TOOL FUNCTION ////////////
        
        //in this mode, an area is outlined
        if (selectMode == 0) {                    
            if(mouseIsPressed) {
                if (mouseX>0 && mouseY>0 && 
                    mouseX<width && mouseY<height) {
                    //if a new outline is started,
                    //setting the start coordinates of the outline
                    //to the current mouse coordinates
                    if(outlineStartX==-1){
                        outlineStartX = mouseX;
                        outlineStartY = mouseY;
                    }
                    if (previousMouseX == -1) {
                        previousMouseX = mouseX;
                        previousMouseY = mouseY;
                    }
                    else {
                        push();
                            strokeWeight(2);
                            stroke(255,0,0);
                            fill(255,0,0);
                            line(previousMouseX, previousMouseY, mouseX, mouseY);
                        pop();
                        previousMouseX = mouseX;
                        previousMouseY = mouseY;
                        //setting outlineComplete to true,
                        //to indicate that the user has drawn an outline
                        outlineComplete = true;
                    }  
                //setting closed to false, to indicate that the outline has not been closed
                closed = false;
                }
            }
            //when the mouse is released after drawing
            //an outline, the outline is closed
            else {
               if (closed == false) {
                    //draws a line connecting current mouse position 
                    //to start coordinates of outline
                    closeOutline();
                   //setting closed to true, to indicate that
                   //the outline is not closed
                   closed = true;
                }
            }     
        }
        //////////// END OF CODE I WROTE MYSELF, INSPIRED BY THE FREEHAND TOOL FUNCTION ////////////
        
        //in this mode, an area is copied 
        if(selectMode==1) {
            //////////// START OF CODE I WROTE MYSELF ////////////
            
            //adding an event listener so when the user double
            //clicks inside an area on the canvas, floodFill 
            //copies objects of all pixels in the area to the
            //array of objects selectedPoints
            canvas.addEventListener("dblclick",floodFill);  
            
            //////////// END OF CODE I WROTE MYSELF ////////////
        }
        //in this mode, the selected area is pasted
        if(selectMode == 2) {   
             //////////// START OF CODE I WROTE MYSELF ////////////
            
            //removing the event listener which copies an area on double click
            canvas.removeEventListener("dblclick",floodFill);
            //adding an event listener so whenever the user clicks on the canvas,
            //the paste function paste the selected area at the mouse position
            canvas.addEventListener("click",paste);
            
            //////////// END OF CODE I WROTE MYSELF ////////////
        }
    };
    //////////////////////// START OF CODE I WROTE MYSELF ////////////////////////
    
    //closes the outline of an area
    var closeOutline = function () {
        push();
            strokeWeight(2);
            stroke(255,0,0);
            fill(255,0,0);
            //connecting the current mouse coordinates,
            //and the point where the outline started.
            //so the shape is automatically closed
            line(mouseX,mouseY,outlineStartX,outlineStartY);
        pop();
       //setting the coordinates of the start of the outline
       //back to -1, so another outline can be started
       outlineStartX=-1;
       outlineStartY=-1;
    };
    
    //function called when the canvas is clicked,
    //pastes the copied region at the mouse position
    var paste = function () {
        loadPixels(); 
        //calculating the x and y distance between the mouse 
        //position and the selected region
        var changeX = mouseX - selectedPoints[0].x;
        var changeY = mouseY - selectedPoints[0].y;
        
        //traversing the array of objects selectedPoints,
        for(var i = 0; i < selectedPoints.length; i++) {
            //adding changeX and changeY to x and y coordinates of selected point,
            //to get the position of an identical point with respect to the mouse position
            var xPos = selectedPoints[i].x + changeX;
            var yPos = selectedPoints[i].y + changeY;
            
            // START OF CODE INSPIRED BY https://p5js.org/reference/#/p5/pixels //
            
            //calculating the index of the pixel at xPos,yPos in the pixels array
            var pixelIndex = (yPos * p * width * p + xPos * p) * 4;
            
            //copying the rgba colour components of the selected point
            //to the rgba colour components of the pixel, in the pixels array
            pixels[pixelIndex]=selectedPoints[i].red;
            pixels[pixelIndex+1]=selectedPoints[i].green;
            pixels[pixelIndex+2]=selectedPoints[i].blue;
            pixels[pixelIndex+3]=selectedPoints[i].alpha; 
            
            // END OF CODE INSPIRED BY https://p5js.org/reference/#/p5/pixels //
        }  
        updatePixels();
    };
    
    //////////////////////// END OF CODE I WROTE MYSELF ////////////////////////
    
    // START OF CODE ADAPTED FROM https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr //

    //This function uses a flood fill algorithm adapted from 
    //https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr
    //to detect pixels within the red outline drawn by the scissors,
    //and push them to the array of objects selectedPoints.
    var floodFill = function (){
        //setting x and y to the mouse coordinates,
        //so that the flood fill algorithm detects
        //uniformly coloured selectedPoints around the mouse position
        var x = mouseX;
        var y = mouseY;

        //if another region was selected before, its point 
        //objects are cleared from the array selectedPoints.
        selectedPoints = [];
       
        //storing mouse position object in the array of objects pointsStack
        const pointsStack = [{ x, y }];
        
        //this set will the points that have been checked
        const visited = new Set();
        
        //while pointsStack is not empty
        while (pointsStack.length) {
           //storing x and y coordinates of the last point in pointsStack
            const x = pointsStack[pointsStack.length-1].x;
            const y = pointsStack[pointsStack.length-1].y;
            //removing the last point from pointsStack
            pointsStack.pop();
            
            //storing colour of the point (x,y), by passing the mouse 
            //coordinates as arguments to the pixelColour function
            const pointColour = helpers.pixelColour(x,y).r +"," 
                            + helpers.pixelColour(x,y).g +"," 
                            + helpers.pixelColour(x,y).b;
            //if the point is outside the canvas, 
            //or if it has been checked before, or
            //if it is the same colour as the red outline
            //traced by scissors
            if (pointColour=="255,0,0" 
                || x < 0 || x >= width 
                || y < 0 || y >= height 
                || visited.has(`${x},${y}`)) {
                continue;
            }
            //if the point is inside the selected region,
            //and has not been checked before
            else {
                //pushing an object containig the pixel's coordinates
                //and colour properties to the selectedPoints array of objects
                selectedPoints.push({
                     x: x, y: y,
                     red: helpers.pixelColour(x,y).r,
                     green: helpers.pixelColour(x,y).g,
                     blue: helpers.pixelColour(x,y).b,
                     alpha: helpers.pixelColour(x,y).a 
                });  
                
                //pushing pixels on the right, left, top and bottom
                //of the current pixel to pointsStack. Using p (pixel density)
                //to get the correct position of pixels
                pointsStack.push({ x: x + 1/p, y });
                pointsStack.push({ x: x - 1/p, y });
                pointsStack.push({ x, y: y + 1/p });
                pointsStack.push({ x, y: y - 1/p });   
            }
            //adding the current point to the set containing checked points
            visited.add(x+","+y);
            //checking if a point has been visited prevents the 
            //flood fill algorithm from entering an infinite loop
        }
        doubleClick = true;
    };
    
    // END OF CODE ADAPTED FROM https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr //
    
    this.unselectTool = function() {
        //setting selectMode back to 0, so when this tool
        //is picked again, a new area can be selected
        selectMode = 0;
        //clearing options
		select(".options").html("");
        
        //////////// START OF CODE I WROTE MYSELF ////////////
        
        //removing event listeners so that floodFill and paste
        //functions are not called after the tool is unselected
        canvas.removeEventListener("dblclick",floodFill);
        canvas.removeEventListener("click",paste);
        //setting outlineComplete to false,
        //so when this tool is selected again,
        //the user outlines a new area to copy
        outlineComplete = false;
        
        //////////// END OF CODE I WROTE MYSELF ////////////
	};
}
