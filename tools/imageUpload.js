function imageUploadTool () {
    this.name = "imageUpload";
    this.icon = "assets/tools/image.png";//image taken from https://icon-icons.com/icon/image/153794
    
    var self = this;
    //stores the input image data
    this.img;
 
    this.draw = function () {
        /////////////// START OF CODE I WROTE MYSELF ///////////////
        
        //storing width and height from the user input ranges
        var width=document.getElementById("width").value;
        var height=document.getElementById("height").value;
        
        //if an image is selected
        if (this.img) {
            //if the mouse is pressed on the canvas
            if(mouseIsPressed) {
                if(mouseX>0 && mouseX<width*p && mouseY>0 && mouseY<height*p) {
                    updatePixels();
                    //displaying the image selected by a user at the mouse position,
                    //the dimensions width and height are from user input ranges
                    image(this.img, mouseX, mouseY, width, height);
                }
            }   
        } 
        
        /////////////// END OF CODE I WROTE MYSELF ///////////////
    };
    
    /*start of code written taking reference from https://p5js.org/reference/#/p5/createFileInput*/
    var displayImage = function (input) {
        if (input.type == 'image') {
            //creating and storing input image data
            self.img = createImg(input.data, 'image');
            self.img.hide();
        }
    };
    /*end of code written taking reference from https://p5js.org/reference/#/p5/createFileInput*/
   
    this.unselectTool = function() {
		//clear options
		select(".options").html("");
	};
    
    this.populateOptions = function() {
        /////////////// START OF CODE I WROTE MYSELF ///////////////
        
        //displaying instructions in the options area
        var Instructions = createDiv ("<b>Instructions</b><br>Choose an image by clicking below. Click on the canvas to place the image.<br><br>");
        Instructions.parent (options);
        
        /////////////// END OF CODE I WROTE MYSELF ///////////////
        
        // START OF ADAPTED FROM https://p5js.org/reference/#/p5/createFileInput //
        
        //creating an image input
        fileInput = createFileInput(displayImage);//I learnt about createFileInput from https://p5js.org/reference/#/p5/createFileInput
        fileInput.style("display","none");//hiding the display of the file input as I am using a label for the file input
        fileInput.id("input");
        
        //creating a label for the file input
        var label = createDiv("<button> <label for='input'>Choose new image</label></button>");
        label.parent(options);
        
        // END OF ADAPTED FROM https://p5js.org/reference/#/p5/createFileInput //
        
        /////////////// START OF CODE I WROTE MYSELF ///////////////
        
        //creating input ranges in the for the width and height of the image
        var Dimensions = createDiv ("<hr><b>Dimensions</b><br> After adjusting the dimensions, click on the canvas again to update the image<br><br>width <input type='range' id='width' min='0' max='1070'><br>height<input type='range' id='height' min='0' max='420'><hr>")
        Dimensions.parent(options);  
        
        /////////////// END OF CODE I WROTE MYSELF ///////////////
	};
}