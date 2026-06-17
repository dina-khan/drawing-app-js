function magicSelectTool () {
	this.icon = "assets/tools/magicselect.png";//image from https://www.canva.com/
	this.name = "magicselect";
    
    ////////////////// START OF CODE I WROTE MYSELF  //////////////////
    
    //array to store objects of selected points
    //containing x and y position properties
    var selectedPoints = [];
    
    //variable to store colour of selected region
    var selectedRegionColour;
    
    this.draw = function () {
        //when the user double clicks the canvas, the magicSelect function
        //selects the uniformly coloured area surrounding the mouse position
        canvas.addEventListener('dblclick', magicSelect);
        //when the canvas is clicked, the function magicPaste
        //pastes the selected area at the mouse position
        canvas.addEventListener('click', magicPaste);
    };
    
    this.populateOptions = function() { 
        //displaying instructions in the options area
        var instructions = createDiv("Double click on an object to select it. Click anywhere on the canvas to paste.");
        instructions.parent(options);
    };

    //magicSelect calls this function for each point checked by its flood fill algorithm
    //outlines the selected region by detecting and colouring points at the boundary
    var highlightSelected = function (x, y, pointColour, mousePosColour) {
        //if the point colour is different from the colour of the mouse point, 
        //it is at the boundary of the selected region.
        if(pointColour != mousePosColour) {
            //push() and pop() used so that stroke colour and 
            //weight is not applied outside this function
            push();
                stroke(255,0,0);
                strokeWeight(3);
                //highlighting the point
                point(x,y);
            pop();
        }
        //note: although points outside the outline are also a different colour from the mouse point,
        //they are not coloured as the flood fill algorithm does not check points beyond the outline
    };
 
    //function called when the canvas is clicked,
    //pastes the selected region at the mouse position
    var magicPaste = function () {
        //calling updatePixels() to erase the outline
        updatePixels();
        
        //loading pixel data from pixels array
        loadPixels();
        //calculating the x and y distance between the mouse 
        //position and the selected region
        var changeX = mouseX - selectedPoints[0].x;
        var changeY = mouseY - selectedPoints[0].y;
        
        //traversing array of objects selectedPoints
        for (var i =0; i<selectedPoints.length;i++) {
            //adding changeX and changeY to x and y coordinates of selected point,
            //to get the position of an identical point with respect to the mouse position
            var xPos = selectedPoints[i].x + changeX;
            var yPos = selectedPoints[i].y + changeY;

            // START OF CODE INSPIRED BY https://p5js.org/reference/#/p5/pixels //

            //calculating the index of the pixel at xPos,yPos in the pixels array
            var pixelIndex = (yPos * p * width * p + xPos * p) * 4;

            //setting the rgba colour components of the pixel in 
            //the pixels array to the colour of the selected region
            pixels[pixelIndex]=selectedRegionColour.r;
            pixels[pixelIndex+1]=selectedRegionColour.g;
            pixels[pixelIndex+2]=selectedRegionColour.b;
            pixels[pixelIndex+3]=selectedRegionColour.a; 
            
            // END OF CODE INSPIRED BY https://p5js.org/reference/#/p5/pixels //
        }
        //saving changes to the pixels array
        updatePixels();
    };
    
    ////////////////// END OF CODE I WROTE MYSELF  //////////////////
    
    // START OF CODE ADAPTED FROM https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr //

    //This function uses a flood fill algorithm adapted from 
    //https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr
    //to detect uniformly coloured points around the mouse position,
    //and push them to the array of objects selectedPoints.
    var magicSelect = function () {
        //setting x and y to the mouse coordinates,
        //so that the flood fill algorithm detects
        //uniformly coloured points around the mouse position
        var x = mouseX;
        var y = mouseY;
        
        //if another region was selected before, its point 
        //objects are cleared from the array selectedPoints.
        selectedPoints = [];
        
        //storing colour of the mouse position, by passing the mouse 
        //coordinates as arguments to the pixelColour function
        selectedRegionColour = helpers.pixelColour(x,y);
        
        //concatenating rgba colour components into a single string
        //so that mouseColour can be easily compared with surrounding points
        const mousePosColour = selectedRegionColour.r +"," 
                            + selectedRegionColour.g +"," 
                            + selectedRegionColour.b+"," 
                            + selectedRegionColour.a;
        
        //storing mouse position object in the array of objects pointsStack
        const pointsStack = [{ x, y }];
        
        //this set will the points that have been checked
        const visited = new Set();
        
        //calling loadPixels() so that the canvas image is stored
        //before the selected region is outlined
        loadPixels();
        
        //while pointsStack is not empty
        while (pointsStack.length) {
            //storing x and y coordinates of the last point in pointsStack
            const x = pointsStack[pointsStack.length-1].x;
            const y = pointsStack[pointsStack.length-1].y;
            //removing the last point from pointsStack
            pointsStack.pop();
            
            //storing colour of the point, by passing its
            //coordinates as arguments to pixelColour function
            const pointColour = helpers.pixelColour(x,y).r +"," 
                                + helpers.pixelColour(x,y).g +"," 
                                + helpers.pixelColour(x,y).b+"," 
                                + helpers.pixelColour(x,y).a;
            
            //this function highlights the point if it is a different colour from the 
            //mouse colour i.e if it is on the outline of the region to be selected
            highlightSelected(x, y, pointColour, mousePosColour);
            
            //if the point is outside the canvas, 
            //or if it has been checked before, or
            //if its colour is different from the mouse point
            if (x < 0 || x >= width 
                || y < 0 || y >= height 
                || visited.has(x+","+y) 
                || pointColour!=mousePosColour) {
                continue;
            }
            //if the point is inside the uniformly coloured region,
            //and has not been checked before
            else { 
                //pushing an object containig the point's coordinates
                //to the selectedPoints array of objects
                selectedPoints.push({x: x,y: y});
                
                //pushing points to the right, left, top and bottom
                //of the current point to pointsStack. Using p (pixel density)
                //to get the correct position of pixels
                pointsStack.push({ x: x + 1/p, y });
                pointsStack.push({ x: x- 1/p, y });
                pointsStack.push({ x, y: y + 1/p });
                pointsStack.push({ x, y: y - 1/p });     
            }
            //adding the current point to the set containing checked points
            visited.add(x+","+y);
            //checking if a point has been visited prevents the 
            //flood fill algorithm from entering an infinite loop
        }
    };
    
    // END OF CODE ADAPTED FROM https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr //
    
    this.unselectTool = function() {
        //clearing options area
        select(".options").html("");
         
        ////////////////// START OF CODE I WROTE MYSELF  //////////////////
         
        //removing event listeners so that magicSelect/magicPaste are 
        //not called when this tool is unselected
        canvas.removeEventListener('dblclick', magicSelect);
        canvas.removeEventListener('click', magicPaste);
        //clearing array of objects for selected points
        selectedPoints=[];
         
        ////////////////// END OF CODE I WROTE MYSELF  //////////////////
	};
}
   