function HelperFunctions() {
	//event handler for the clear button event clears the screen
	select("#clearButton").mousePressed(function() {
        
        ////////////////// START OF ORIGINAL CODE //////////////////
        
        //If the user has not finished an editable lines/curves shape
        if(toolbox.selectedTool.name =="editable lines curves" 
            && !toolbox.selectedTool.finishDrawing) {
            //alerting the user to finish the shape before clearing the canvas
            alert("You must finish the shape before clearing the canvas. Click the 'finish shape' button");
        }
        
        ////////////////// END OF ORIGINAL CODE //////////////////
        
        else {
            background(255,255,255,255);

            ////// START OF CODE ADAPTED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI //////

            //setting drawingStateIndex to -1, to indicate no drawing states present.
            drawingStateIndex = -1; 
            //clearing all drawing states stored in undoArray and redoArray
            undoArray = [];
            redoArray = [];

            ////// END OF CODE ADAPTED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI //////

            //call loadPixels to update the drawing state
            //this is needed for the mirror tool
            loadPixels();
        }
	});

	//event handler for the save image button saves the canvas to the local file system    
	select("#saveImageButton").mouseClicked(function() {
        saveCanvas('drawing','jpg')
	});
    
    //event handler for the undo button
    //puts the previous drawing state data on the canvas    
    select("#undoButton").mouseClicked(function() {
        
         ////////////////// START OF ORIGINAL CODE //////////////////
        
        //If the user has not finished an editable lines/curves shape
        if(toolbox.selectedTool.name =="editable lines curves" 
            && !toolbox.selectedTool.finishDrawing) {
            //alerting the user to finish the shape before undo
            alert("You must finish the shape before undo. Click the 'finish shape' button");
        }
        
        ////////////////// END OF ORIGINAL CODE //////////////////
        
        //A drawing state does not exist if nothing has been drawn on the canvas or the canvas has been cleared
        //This conditional ensures undo happens only if a drawing state exists
        else if (drawingStateIndex>=0){
                ////// START OF ORIGINAL CODE INSPIRED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI ////// 

                //The last element in undoArray stores the current drawing state image data
                //removing current drawing state from undoArray and adding to redoArray,so it can be retrieved on redo
                redoArray.push(undoArray.pop());

                ////// END OF ORIGINAL CODE INSPIRED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI //////

                ////// START OF CODE ADAPTED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI //////

                //If drawingStateIndex is 0, the drawing is in its first state.
                if (drawingStateIndex==0){
                    //setting drawingStateIndex to -1, to indicate that there is no drawing state before this
                     drawingStateIndex=-1; 
                    //clearing the background
                     background(255);
                }
                //If drawingStateIndex is positive, a previous drawing state exists.
                else {
                    //decrementing drawingStateIndex, to indicate that the drawing state takes its previous state
                    drawingStateIndex -= 1;
                    //the image data for the previous drawing state is stored in undoArray
                    //drawing this image data on the canvas
                    context.putImageData(undoArray[drawingStateIndex],0,0);
                    loadPixels();
                }
                ////// END OF CODE ADAPTED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI //////
        }
   });
    
    ////// START OF ORIGINAL CODE INSPIRED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI //////
    
    //event handler for the redo button
    //puts the next drawing state data on the canvas   
    select("#redoButton").mouseClicked(function() {
        //the last element of redoArray stores image data of next drawing state
        //drawing this image data on the canvas
        context.putImageData(redoArray[redoArray.length-1],0,0);
        loadPixels();
        //incrementing drawingStateIndex to indicate that the drawing enters next state
        drawingStateIndex+=1;
        //Now, the last element in redoArray is the current drawing state image data
        //removing current drawing state from redoArray, adding it to undoArray
        //so that the last element in redoArray stores next drawing state, not current drawing state
        undoArray.push(redoArray.pop());    
    });
    
    ////// END OF ORIGINAL CODE INSPIRED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI //////
    
    //event handler for when the mouse is clicked on the canvas
    //the drawing enters a new state, which is pushed to undoArray. 
    select("#content").mouseClicked(function() {
        ////// START OF CODE ADAPTED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI //////
        
        //getting the canvas image data (p represents the pixel density)
        var drawingState = context.getImageData(0,0,width*p, height*p);
        //adding the drawing state image data to the undoArray
        undoArray.push(drawingState);
        //incrementing the drawingStateIndex
        drawingStateIndex+=1;
        
        ////// END OF CODE ADAPTED FROM https://youtu.be/wCwKkT1P7vY?si=_DsC0Diq6BYPfpYI //////
    });   
    
    // START OF CODE ADAPTED FROM https://p5js.org/reference/#/p5/pixels //
    //this.pixelColour is used by the bucket fill tool, scissors tool and magic select tool
    
    //function to extract the colour of point (x,y)
    //returns an object containing rgba colour components
    this.pixelColour = function (x,y) {
        //calculating the index of the pixel at the point (x,y)
        //rounding x and y as pixelIndex must be an integer
        //using p (pixel density) in calculations
        var pixelIndex = (round (y) * p * width * p + round(x) * p) * 4;
        
        //returning an object containing rgba colour components
        return {
            r:pixels[pixelIndex], 
            g:pixels[pixelIndex + 1],
            b: pixels[pixelIndex + 2], 
            a: pixels[pixelIndex + 3]
        };
    };
    
    // END OF CODE ADAPTED FROM https://p5js.org/reference/#/p5/pixels //
}