//this function is inspired by the Toolbox() function.
//when the shapes tool is selected from the toolbox, 
//a shapesbox is created in the options area 
function shapesTool() {
    this.name = "Shapes";
    this.icon = "assets/tools/shapes.png";
    
    var self = this;
	this.shapes = [];
	this.selectedShape = null;
    
    //keeps track of whether fill or no fill is selected
    this.nofill = false;
    
    this.unselectTool = function() {
		updatePixels();
		//clear options
		select(".options").html("");
	};
    
    this.populateOptions=function() {
        //Creating the title for the shapesbox
        var title = createDiv("<b>Select a shape</b><hr>");
        title.parent(options);
        
        shapesbox = new shapesTool(); 
        
        // For each shape function, 
        //I took inspiration from the LineToTool() function, 
        //adapting the drawing code to each particular shape
        
        //Adding shapes to the shapesbox
        shapesbox.addShape(new triangleShape());
        shapesbox.addShape(new halfTriangleShape());
        shapesbox.addShape(new circleShape());
        shapesbox.addShape(new ellipseShape());
        shapesbox.addShape(new squareShape());
        shapesbox.addShape(new rectangleShape());
        shapesbox.addShape(new parallelogramShape());
        shapesbox.addShape(new diamondShape());
        shapesbox.addShape(new horizontalArrowShape());
        shapesbox.addShape(new verticalArrowShape());
        shapesbox.addShape(new obroundShape());
        shapesbox.addShape(new squircleShape());
        
        /////////// START OF CODE I WROTE MYSELF ///////////
        
        //creating an input range for the outline thickness
        var outlineThickness = createDiv ("<hr><b>Outline</b><br> Thickness<br><input type='range' id='thickness' min='0' max='100' value='2'>");
        outlineThickness.parent(options);
        
        //creating colour input for the outline
        var outlineColour = createDiv("Colour<br><input type='color' id='outlineColour' value='#ebc9bb'><hr>");
        outlineColour.parent (options);
        
        //creating a fill button toggle
        var fillButton = createButton("No Fill");
        fillButton.parent(options);
        
        //event handler function for when the fill button is pressed
        fillButton.mousePressed(function () {
            //if the current style is no fill
            if(self.nofill == true) {
                self.nofill=false;
                //changing the writing on the fill button
                fillButton.html("No fill");
            }
            //if the current style is fill
            else {
                self.nofill = true;
                //changing the writing on the fill button
                fillButton.html("Fill");
            }   
        });
        /////////// END OF CODE I WROTE MYSELF ///////////
    };
    
    this.draw= function() {
        /////////// START OF CODE I WROTE MYSELF ///////////
        push();
            //setting the stroke weight to the input value
            var thickness = document.getElementById("thickness").value;
            strokeWeight(thickness);

            //setting the outline colour to the input value
            var outline = document.getElementById("outlineColour").value;

            //this conditional ensure that an outline is not drawn
            //if the outline thickness is 0
            if (document.getElementById("thickness").value !=0) {
                stroke(outline);
            }

            //if the user has selected no fill
            if (self.nofill == true) {
                noFill();
            }
            //if the user has selected fill,
            //the fill style is set to the selected colour
            //from the colour pallete
            else {
                fill(colourP.selectedColour);
            } 
            //calling the draw function for the selected shape
            shapesbox.selectedShape.draw();
        pop();
        //push() and pop() ensure that the stroke weight
        //and colour are not applied outside the shapes tool
        
        /////////// END OF CODE I WROTE MYSELF ///////////
    };

	var shapesItemClick = function() {
		//remove any existing borders
		var shapes = selectAll(".shapesItem");
		for (var i = 0; i < shapes.length; i++) {
			shapes[i].style('border', '0')
		}

		var shapeName = this.id().split("shapesItem")[0];
		self.selectShape(shapeName);

		//call loadPixels to make sure most recent changes are saved to pixel array
		loadPixels();
	};

	//add a new shape icon to the html page
	var addShapeIcon = function(icon, name) {
		var shapesItem = createDiv("<img src='" + icon + "'></div>");
		shapesItem.class('shapesItem')
		shapesItem.id(name + "shapesItem");
		shapesItem.parent(options);
		shapesItem.mouseClicked(shapesItemClick);
	};

	//add a shape to the shapes array
	this.addShape = function(shape) {
		//check that the object shape has an icon and a name
		if (!shape.hasOwnProperty("icon") || !shape.hasOwnProperty("name")) {
			alert("make sure your shape has both a name and an icon");
		}
		this.shapes.push(shape);
		addShapeIcon(shape.icon, shape.name);
		//if no shape is selected (ie. none have been added so far)
		//make this shape the selected one.
		if (this.selectedShape == null) {
			this.selectShape(shape.name);
		}
	};

	this.selectShape = function(shapeName) {
		//search through the shapes for one that's name matches
		//shapeName
		for (var i = 0; i < this.shapes.length; i++) {
			if (this.shapes[i].name == shapeName) {
				//select the shape and highlight it
				this.selectedShape = this.shapes[i];
				select("#" + shapeName + "shapesItem").style("border", "2px solid #b47a64");
			}
		}
	};	
}