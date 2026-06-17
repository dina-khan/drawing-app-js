function bucketTool () {
	this.icon = "assets/tools/bucket.jpg";//image taken from pinterest
	this.name = "Bucket";
    
    //boolean variables that keep track
    //of which pattern is selected
    var horizontal;
    var vertical;
    var dots;
    
    this.draw = function () {
        ////// START OF CODE I WROTE MYSELF //////
        
        //when the canvas is clicked, floodFill fills in 
        //the uniformly coloured area surrounding the mouse position
        canvas.addEventListener('click', floodFill); 
        
        ////// END OF CODE I WROTE MYSELF //////
    };
    
    // START OF CODE ADAPTED FROM https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr //
    
    // Flood fill algorithm
    var floodFill = function () {
        //setting x and y to the mouse coordinates,
        //so that the flood fill algorithm detects
        //uniformly coloured points around the mouse position
        var x = mouseX;
        var y = mouseY;
        
        //storing colour of the mouse position, by passing the mouse 
        //coordinates as arguments to the pixelColour function
        const mousePosColour = helpers.pixelColour(x,y).r +"," 
                            + helpers.pixelColour(x,y).g +"," 
                            + helpers.pixelColour(x,y).b+"," 
                            + helpers.pixelColour(x,y).a;
        
         //storing mouse position object in the array of objects pointsStack
        const pointsStack = [{ x, y }];
        
        //this set will the points that have been checked
        const visited = new Set();
        
        //while pointspointsStack is not empty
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
                strokeWeight(1);
                //colouring the point 
                point(x,y);
                //this function points surrounding (x,y) to pointsStack,
                //according to the pattern selected
                addPoints(x, y, pointsStack);
            }
            //adding the current point to the set containing checked points
            visited.add(x+","+y);
            //checking if a point has been visited prevents the 
            //flood fill algorithm from entering an infinite loop
        }
    };
    
    // END OF CODE ADAPTED FROM https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr //
    
    this.unselectTool = function() {
        ////// START OF CODE I WROTE MYSELF //////
        
        //removing event listener, so clicked areas are not 
        //filled after the tool is unselected
		canvas.removeEventListener("click", floodFill);
        
        ////// END OF CODE I WROTE MYSELF //////
        
        //clearing options
        select(".options").html("");
	};
    
    //////////// START OF CODE I WROTE MYSELF ////////////
    
    this.populateOptions = function() {
        //displaying instructions to select a fill pattern
        var pattern=createDiv("Select a Fill Pattern");
        pattern.parent(options);
        
        //creating a solid fill button
        let solidFill = createButton("Solid fill");
        solidFill.parent(options);
        //styling the border to show that solid fill is selected
        solidFill.style("border","thick groove black");
        solidFill.style("width","200px");
        //event handler function for when solid fill button is clicked
        solidFill.mouseClicked(function () {
            //styling the solid fill button border differently from the 
            //other pattern buttons to show that it is selected
            solidFill.style("border","thick groove black");
            verticalLines.style("border","2px outset black");
            polkaDots.style("border","2px outset black");
            horizontalLines.style("border","2px outset black");
            
            //setting these to false so that dots, vertical lines,
            //or horizontal lines are not drawn
             dots = false;
             vertical = false;
             horizontal = false;
        });
        
        //creating a horizontal lines button
		let horizontalLines = createButton("Horizontal lines");
        horizontalLines.parent(options);
        horizontalLines.style("width","200px");
        //event handler function for when horizontal lines button is selected
        horizontalLines.mouseClicked(function () {
            //styling the horizontal lines button border differently from the 
            //other pattern buttons to show that it is selected
            horizontalLines.style("border","thick groove black");
            verticalLines.style("border","2px outset black");
            polkaDots.style("border","2px outset black");
            solidFill.style("border","2px outset black");
            
            //setting horizontal to true so that horizontal lines are filled in
             horizontal = true;
            //setting these to false so dots or vertical lines are not drawn
             vertical = false;
             dots= false;  
        });
        
        //creating a vertical lines button
        let verticalLines = createButton("Vertical lines");
        verticalLines.parent(options);
        verticalLines.style("width","200px");
        //event handler function for when the vertical lines button is clicked
        verticalLines.mouseClicked(function () {
            //styling the vertical lines button border differently from the 
            //other pattern buttons to show that it is selected
            verticalLines.style("border","thick groove black");
            polkaDots.style("border","2px outset black");
            horizontalLines.style("border","2px outset black");
            solidFill.style("border","2px outset black");
            
            //setting vertical to true so that vertical lines are filled in
             vertical = true;
            //setting these to false so that horizontal lines or dots are not drawn
             horizontal = false;
             dots = false;
        });
        
        //creating a polka dots button
        let polkaDots = createButton("Polka dots");
        polkaDots.parent(options);
        polkaDots.style("width","200px");
        //event handler function for when the polka dots button is clicked
        polkaDots.mouseClicked(function () {
            //styling the polka dots button border differently from the 
            //other pattern buttons to show that it is selected
            polkaDots.style("border","thick groove black");
            verticalLines.style("border","2px outset black");
            horizontalLines.style("border","2px outset black");
            solidFill.style("border","2px outset black");
            
            //setting dots to true so that polka dots are filled in
             dots = true;
            //setting these to false so that horizontal or vertical lines are not drawn
             vertical = false;
             horizontal = false;
        });
        
        //displaying a message to experiment with patterns
        var message=createDiv("<hr>Experiment with different patterns and colours!<br>");
        message.parent(options);
    };
    //////////// END OF CODE I WROTE MYSELF ////////////
    
    // START OF CODE ADPATED FROM https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr //
    //I adapted the code for solid fill to create more patterns (horizontal lines, vertical lines and polka dots)
    
    //this function is called by floodFill for each point it checks within the uniformly coloured region
    //adds points surrounding (x,y) to pointsStack, according to the pattern selected
    var addPoints = function (x,y,pointsStack) {
        //if the horizontal lines pattern is selected,
        //points to the immediate right and left of (x,y) are added to the stack
        //top and bottom points are added leaving a gap of 1 pixel from (x,y)
        //so horizontal lines are drawn with a gap of 1 pixels inbetween
        if (horizontal == true) {
            pointsStack.push({ x: x + 1, y });
            pointsStack.push({ x: x - 1, y });
            pointsStack.push({ x, y: y + 2 });
            pointsStack.push({ x, y: y - 2});  
        }
        //if the vertical lines pattern is selected,
        //points to the immediate top and bottom of (x,y) are added to the stack
        //right and left points are added leaving a gap of 1 pixel from (x,y)
        //so vertical lines are drawn with a gap of 1 pixel inbetween
        else if ( vertical == true) { 
            pointsStack.push({ x: x + 2, y });
            pointsStack.push({ x: x - 2, y });
            pointsStack.push({ x, y: y + 1 });
            pointsStack.push({ x, y: y - 1 });  
        }
        //if the polka dots pattern is selected,
        //points to the right, left, top and bottom
        //are added leaving a gap of 1 pixel from (x,y)
        else if ( dots == true){
            pointsStack.push({ x: x + 2, y});
            pointsStack.push({ x: x - 2, y});
            pointsStack.push({ x, y: y + 2 });
            pointsStack.push({ x, y: y - 2 });  
        }
        //if solid fill is selected,
        //points to the immediate right, left,
        //top and bottom of (x,y) are added leaving 
        //no gap inbetween, resulting in a solid fill
        else {
            pointsStack.push({ x: x + 1, y });
            pointsStack.push({ x: x- 1, y });
            pointsStack.push({ x, y: y + 1 });
            pointsStack.push({ x, y: y - 1});   
        }   
    };
    
    // END OF CODE ADAPTED https://www.youtube.com/live/a7qCVxq-dWE?si=SNN6kfzCEAoIqBPr //
}