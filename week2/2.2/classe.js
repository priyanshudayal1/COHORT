class Shape {
    constructor(shape, color) {
        this.shape = shape;
        this.color = color;
    }

    printShape(){
        console.log(this.shape);
    }
};

const Rect=new Shape('Rectangle','Blue');

Rect.printShape();