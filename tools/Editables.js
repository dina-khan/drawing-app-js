//This function is adapted from the editable shapes code template on coursera
//I added curves drawing functionality,
//created and styled html buttons for curves/lines,
//refactored the code into functions etc
function editableTool(){
    this.icon = "assets/tools/linescurves.png";
    this.name = "editable lines curves";
    
    //variables that store button elements
    var editButton;
    var verticesButton;
    var finishButton;
    
    //boolean variable that keeps track of whether
    //the edit shape or add vertices option is selected
    var editMode = false;
    //stores vertices of the current shape
    var currentShape = [];
    
    ///////// START OF CODE I WROTE MYSELF /////////
    
    //variables that store curves and lines button elements
    var curvesButton;
    var linesButton;
    
    //boolean variable that keeps track of whether
    //the curves or lines option is selected
    var curves;
    
    //boolean variable used by HelperFunctions() to disable undo and 
    //clear canvas functionality if the shape is not finished
    this.finishDrawing;
    
    ///////// END OF CODE I WROTE MYSELF /////////

    var self = this;

    this.populateOptions=function () {
        
        /////////// START OF CODE I WROTE MYSELF ///////////
        
        //initializing curves to false, so that lines are drawn by default
        curves = false;
        //when the canvas is clicked, addingVertices function adds 
        //mouse coordinates to currentShape array (if editMode is false)
        canvas.addEventListener ("click", addingVertices);

        //displaying a title for the instructions
        var instructionsTitle = createDiv("<b>Instructions<b><br>");
        instructionsTitle.parent(options);

        //displaying instructions below the title
        var instructions = createDiv("Click points on the screen to define vertices of lines/curves<hr>");
        instructions.parent(options);

        //displaying instructions to select an action
        var actionInstruction = createDiv("<b>Select an action<b>");
        actionInstruction.parent(options)

        //creating an edit shape button
        editButton = createButton("Edit Shape");
        editButton.parent(options);
        //removing the border to show that this button is not selected
        editButton.style("border","none");

         /////////// END OF CODE I WROTE MYSELF ///////////
        
        //event handler function for when the edit button is pressed
        editButton.mousePressed(function () { 
            //editMode set to true to enable editing functionality
            editMode=true;
            
            /////////// START OF CODE I WROTE MYSELF ///////////
            
            //adding a border to editButton, to indicate that it is selected
            editButton.style("border","2px groove black");
            //removing border from verticesButton, to indicate that is unselected
            verticesButton.style("border","none");
            
             /////////// END OF CODE I WROTE MYSELF ///////////
        });
        
        /////////// START OF CODE I WROTE MYSELF ///////////

        //creating an add vertices button
        verticesButton = createButton("Add Vertices");
        verticesButton.parent(options);
        //adding a border to show that this button is selected initially
        verticesButton.style("border","2px groove black");

        /////////// END OF CODE I WROTE MYSELF ///////////
        
        //event handler function for when the button is pressed
        verticesButton.mousePressed(function () {
            //editMode set to false to enable adding vertices
            editMode=false;
            
            /////////// START OF CODE I WROTE MYSELF ///////////
            
            //adding border to verticesButton, to indicate that it is selected
            verticesButton.style("border","2px groove black");
            //removing border from editButton, to indicate that it is not selected
            editButton.style("border","none");
            
            /////////// END OF CODE I WROTE MYSELF ///////////
        });

        /////////// START OF CODE I WROTE MYSELF ///////////
        
        //displaying instructions to finish the shape
        var finishInstruction = createDiv("<br>Click below if the shape is good to go!")
        finishInstruction.parent(options);

        //creating a finish shape button
        finishButton = createButton ("Finish Shape");
        finishButton.parent(options);

        /////////// END OF CODE I WROTE MYSELF ///////////
        
        //event handler function for when the finish shape button is pressed
        finishButton.mousePressed(function(){
            //function that saves drawing, sets editMode
            // to false, and clears currentShape array
            self.finishShape();
            
            /////////// START OF CODE I WROTE MYSELF ///////////
            
            //variable indicating that the shape is finished,
            //used by HelperFunctions() to enable undo/clear canvas
            self.finishDrawing=true;
            
            /////////// END OF CODE I WROTE MYSELF ///////////
        });

        /////////// START OF CODE I WROTE MYSELF ///////////
        
        //displaying instructions to select an option
        var optionInstruction = createDiv("<hr><b>Select an option<b>");
        optionInstruction.parent(options);

        //creating a button to select curves
        curvesButton = createButton("curves");
        curvesButton.parent(options);
        //removing the border to show that the curves option is not selected initially
        curvesButton.style("border","none");

        //event handler function for when the curves button is pressed
        curvesButton.mousePressed(function () {
            //alerting the user to click at least three points
            alert("Click at least three points on the canvas to draw a curve");
            //adding a border to the curves button to indicate that it is selected
            curvesButton.style("border","2px groove black");
            //removing border from the lines button to indicate that it is unselected
            linesButton.style("border","none");
            //finishing previous lines/curves shape,before starting new curves shape
            self.finishShape();
            //setting curves to true,
            //so curves are drawn, not lines
            curves = true;
            draw();
        });

        //creating a button to select lines
        linesButton = createButton("lines");
        linesButton.parent(options);
        //adding a border to show that the lines option is selected initially
        linesButton.style("border","2px groove black");

        //event handler function for when the lines button is pressed
        linesButton.mousePressed(function () { 
            //adding a border to the lines button to indicate that it is selected
            linesButton.style("border","2px groove black");
            //removing border from the curves button to indicate that it is unselected
            curvesButton.style("border","none");
            //finishing previous lines/curves shape, before starting new lines shape
            self.finishShape();
            //setting curves to false,
            //so lines are drawn, not curves
            curves = false;
            draw();
        });
        /////////// END OF CODE I WROTE MYSELF ///////////
    };
    
    //function that is called when a shape is finished
    this.finishShape = function () {
        //setting editMode to false,
        //so the shape is not edited further
        editMode = false;
        //saving the shape drawing
        draw();
        loadPixels();
        //clearing the vertices of the finished
        //shape from the currentShape array
        currentShape=[];
    }
    
    //event handler function called when the canvas is clicked
    //adds vertices to currentShape if editMode is false
    var addingVertices = function () {
        //if editMode is false (the add vertices button is selected)
		if(!editMode) {
            //adding mouse coordinates to currentShape 
            //array which stores shape vertices 
            currentShape.push
            ({x:mouseX,
            y: mouseY});
            
            ////////START OF CODE I WROTE MYSELF////////
            
            //variable indicating that the shape is not finished,
            //used by HelperFunctions() to disable undo/clear canvas
            self.finishDrawing=false;
            
            ////////END OF CODE I WROTE MYSELF////////
		}
    };
    
    //function called when the canvas is clicked and editMode is true
    var editShape = function () {
        for (var i = 0;i<currentShape.length;i++) {
            if(dist ( currentShape[i].x,currentShape[i].y,mouseX,mouseY)<20) {
                currentShape[i].x=mouseX;
                currentShape[i].y=mouseY;
            }
        }
    };
    
    //draw and edit lines/curves
    this.draw=function () {
        updatePixels();
        strokeWeight(2);
        noFill();
        
        /////////// START OF CODE I WROTE MYSELF ///////////
        
        //drawing curves if the user selected curves
        if (curves == true) {
            drawCurves();   
        }
        //drawing lines if the user selected lines
        else {
            drawLines();
        }
        /////////// END OF CODE I WROTE MYSELF ///////////
        
        //editing the shape if the canvas is pressed and editMode is true
        if (mouseIsPressed && mousePressOnCanvas()) {
            if (editMode) {
                editShape();
            }   
        }
    };
    
    ///////// START OF CODE I ADAPTED FROM LINES DRAWING CODE/////////
    
    //draws curves connecting vertices in currentShape array
    var drawCurves = function () {
        //a curve can be drawn if there are at least three vertices
        if (currentShape.length>2) {
            beginShape();
                //defining the first vertex of the curve
                curveVertex(currentShape[0].x, currentShape[0].y);
                
                //traversing currentShape,adding all vertices to the curve
                for (var i =0;i<currentShape.length;i++) {
                    curveVertex(currentShape[i].x, currentShape[i].y);
                    //highlighting curve vertices with red circles if editMode is true
                    if(editMode) {
                        fill ("red");
                        ellipse(currentShape[i].x,currentShape[i].y,10);
                        noFill();
                    }
                }
                //defining the last vertex of the curve, the last coordinates added to currentShape
                curveVertex(currentShape[currentShape.length-1].x, currentShape[currentShape.length-1].y); 
           endShape();
        } 
    };
    
    ///////// END OF CODE I ADAPTED FROM LINES DRAWING CODE/////////
    
    //draws lines connecting vertices in currentShape array
    var drawLines = function () {
        beginShape();
            //traversing currentShape, adding vertices to the lines shape
            for (var i = 0; i < currentShape.length; i++) {
                vertex(currentShape[i].x, currentShape[i].y);
                //highlighting curve vertices with red circles if editMode is true
                if (editMode) {
                    fill ('red');
                    ellipse(currentShape[i].x,currentShape[i].y,10);
                    noFill();
                }
            }
        endShape(); 
    };

	this.unselectTool = function () {
        //clear options
        select("#options").html("");
        
        /////////// START OF CODE I WROTE MYSELF ///////////
        
        //removing event listener, so clicking on the canvas does 
        //not add vertices after this tool is unselected
        canvas.removeEventListener ("click", addingVertices);
        //function that saves drawing, sets editMode
        // to false, and clears currentShape array
        self.finishShape();
        //variable indicating that the shape is finished,
        //used by HelperFunctions() to enable undo/clear canvas
        self.finishDrawing=true;
        //setting fill colour, so that noFill() used 
        //in this tool is not applied to other tools
        fill(context.fillStyle);
        
        /////////// END OF CODE I WROTE MYSELF ///////////
    };
    
    //returns true if the mouse is on the canvas
    var mousePressOnCanvas = function () {
	   if (mouseX > 0 &&
            mouseX < width &&
            mouseY > 0 &&
            mouseY < height) {
            return true;
	   }
	   return false;
    };  
}