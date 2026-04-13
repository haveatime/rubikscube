
/*
* the Rubikscube have six directions include six faces (up, front, right, back, left and down).
* this class records these six directions with their central block's color.
*
*/
class DirectionTransformation {

    #up;
    #down;
    #front;
    #back;
    #left;
    #right;

    constructor(upface, frontface, rightface, backface, leftface, downface) {
            this.#up=upface;
            this.#front=frontface;
            this.#right=rightface;
            this.#back=backface;
            this.#left=leftface;
            this.#down=downface;
        }

        getUpDirection()
        {
            return this.#up;
        }
        getFrontDirection()
        {
            return this.#front;
        }
        getRightDirection()
        {
            return this.#right;
        }
        getBackDirection()
        {
            return this.#back;
        }
        getLeftDirection()
        {
            return this.#left;
        }
        getDownDirection()
        {
            return this.#down;
        }

        obtainOppositeDirection(face)
        {
            switch (face) {
            case this.#up:
                return this.#down;
                break;
            case this.#front:
                return this.#back;
                break;
            case this.#right:
                return this.#left;
                break;
            case this.#back:
                return this.#front;
                break;
            case this.#left:
                return this.#right;
                break;
            case this.#down:
                return this.#up;
                break;
            default:
                return undefined;
            }
        }

        /*
         * obtain the shift table according axis's face and clockwise
         * there are four shift steps in the table.
         */
        obtainShiftTableWithAxisFace(axisface,clockwise=true)
        {
            let shifttable = new Array();

            switch (axisface) {
            case this.#up:
                /* when faced the up，clockwise order is back right front left */
                shifttable = [this.#back,this.#right,this.#front,this.#left];
                break;
            case this.#front:
                /* when faced the front，clockwise order is up right down left */
                shifttable = [this.#up,this.#right,this.#down,this.#left];
                break;
            case this.#right:
                /* when faced the right，clockwise order is up back down front */
                shifttable = [this.#up,this.#back,this.#down,this.#front];
                break;
            case this.#back:
                /* when faced the back，clockwise order is up left down right */
                shifttable = [this.#up,this.#left,this.#down,this.#right];
                break;
            case this.#left:
                /* when faced the left，clockwise order is up front down back */
                shifttable = [this.#up,this.#front,this.#down,this.#back];
                break;
            case this.#down:
                /* when faced the down，clockwise order is front right back left */
                shifttable = [this.#front,this.#right,this.#back,this.#left];
                break;
            default:
                shifttable = undefined;
            }

            if( clockwise )
                return shifttable;
            else
                return shifttable.toReversed();
        }

        /*
         * form all the block tagpapers on the axis face.
         * there are 9 tagpapers on 9 blocks with this face.
         */
        formNineTagPapersOnEndFace(shifttable,axisface)
        {
            return [ {tagfaces:[shifttable[0],shifttable[3],axisface],whichface:axisface},
                    {tagfaces:[shifttable[0],axisface],whichface:axisface},
                    {tagfaces:[shifttable[0],shifttable[1],axisface],whichface:axisface},
                    {tagfaces:[shifttable[3],axisface],whichface:axisface},
                    {tagfaces:[axisface],whichface:axisface},
                    {tagfaces:[axisface,shifttable[1]],whichface:axisface},
                    {tagfaces:[shifttable[3],axisface,shifttable[2]],whichface:axisface},
                    {tagfaces:[axisface,shifttable[2]],whichface:axisface},
                    {tagfaces:[axisface,shifttable[1],shifttable[2]],whichface:axisface} ];
        }

        /*
         * form all the block tagpapers surrond the axis face.
         * there are 12 tagpapers on 8 blocks with outer layer.
         */
        formSurroundTagPapersOnOuterLayer(shifttable,axisface)
        {
            return [ {tagfaces:[shifttable[0],shifttable[3],axisface],whichface:shifttable[0]},
                    {tagfaces:[shifttable[0],axisface],whichface:shifttable[0]},
                    {tagfaces:[shifttable[0],shifttable[1],axisface],whichface:shifttable[0]},
                    {tagfaces:[shifttable[0],shifttable[1],axisface],whichface:shifttable[1]},
                    {tagfaces:[axisface,shifttable[1]],whichface:shifttable[1]},
                    {tagfaces:[axisface,shifttable[1],shifttable[2]],whichface:shifttable[1]},
                    {tagfaces:[axisface,shifttable[1],shifttable[2]],whichface:shifttable[2]},
                    {tagfaces:[axisface,shifttable[2]],whichface:shifttable[2]},
                    {tagfaces:[shifttable[3],axisface,shifttable[2]],whichface:shifttable[2]},
                    {tagfaces:[shifttable[3],axisface,shifttable[2]],whichface:shifttable[3]},
                    {tagfaces:[shifttable[3],axisface],whichface:shifttable[3]},
                    {tagfaces:[shifttable[0],shifttable[3],axisface],whichface:shifttable[3]} ];
        }

        /*
         * form all the block tagpapers surrond the axis face.
         * there are 12 tagpapers on 8 blocks with middle layer.
         */
        formSurroundTagPapersOnMiddleLayer(shifttable,axisface)
        {
            return [ {tagfaces:[shifttable[0],shifttable[3]],whichface:shifttable[0]},
                    {tagfaces:[shifttable[0]],whichface:shifttable[0]},
                    {tagfaces:[shifttable[0],shifttable[1]],whichface:shifttable[0]},
                    {tagfaces:[shifttable[0],shifttable[1]],whichface:shifttable[1]},
                    {tagfaces:[shifttable[1]],whichface:shifttable[1]},
                    {tagfaces:[shifttable[1],shifttable[2]],whichface:shifttable[1]},
                    {tagfaces:[shifttable[1],shifttable[2]],whichface:shifttable[2]},
                    {tagfaces:[shifttable[2]],whichface:shifttable[2]},
                    {tagfaces:[shifttable[3],shifttable[2]],whichface:shifttable[2]},
                    {tagfaces:[shifttable[3],shifttable[2]],whichface:shifttable[3]},
                    {tagfaces:[shifttable[3]],whichface:shifttable[3]},
                    {tagfaces:[shifttable[0],shifttable[3]],whichface:shifttable[3]} ];
        }

        /*
         * get current face's next shift face from shifttable
         * 
         */
        getNextShiftFace(shifttable,currentface,forward=1)
        {
            /* avoid length is minus */
            if(shifttable.length<=0)
                return currentface;

            /* avoid forward is minus */
            while(forward<0)
            {
                forward+=shifttable.length;
            }

            let faceindex = shifttable.indexOf(currentface);
            if( faceindex >= 0 )
            {
                let newindex = (faceindex+shifttable.length+forward)%shifttable.length;
                return shifttable[newindex];
            }
            else
                return currentface;
        }

        /*
        *  turn over 90 degrees multiple times, must reset six directions again.
        *
        */
        turnOverEntirely(axisface,clockwise=true,multiple=1)
        {
            let shifttable = this.obtainShiftTableWithAxisFace(axisface,clockwise);
            let backstep = multiple*-1;
            
            this.#up = this.getNextShiftFace(shifttable,this.#up,backstep);
            this.#front = this.getNextShiftFace(shifttable,this.#front,backstep);
            this.#right = this.getNextShiftFace(shifttable,this.#right,backstep);
            this.#back = this.getNextShiftFace(shifttable,this.#back,backstep);
            this.#left = this.getNextShiftFace(shifttable,this.#left,backstep);
            this.#down = this.getNextShiftFace(shifttable,this.#down,backstep);
        }
}

/*
* every tag paper has one color with a generic block.
* this tag paper is attached on the block's side with the central color of the face.
*/
class TagPaper {

    #color;
    #face;
    #block;

    constructor(color, face) {
            this.#color=color;
            this.#face=face;
        }
        getColor()
        {
            return this.#color;
        }
        getFace()
        {
            return this.#face;
        }
        attachOnBlock(block)
        {
            this.#block=block;
        }
        changeHostFace(face)
        {
            this.#face=face;
        }
}

/*
* every central block has one tagpaper object.
* every edge block has two tagpaper objects.
* every corner block has three tagpaper objects.
*/
class GenericBlock {

    #tagPapers;

    constructor() {
        this.#tagPapers = new Array();
    }

    addOneTagPaper( tagpaper )
    {
        this.#tagPapers.push(tagpaper);
        tagpaper.attachOnBlock(this);
    }

    getFirstTagColor()
    {
        if(this.#tagPapers.length>0)
            return this.#tagPapers[0].getColor();
        else
            return undefined;
    }

    findOneTagPaper(whichface)
    {
        for(let tagindex=0;tagindex<this.#tagPapers.length;tagindex++)
        {
            if(this.#tagPapers[tagindex].getFace() == whichface)
                return this.#tagPapers[tagindex];
        }

        return undefined;
    }

    #compareSetEqual(setleft, setright)
    {
        if (setleft.size !== setright.size)
        {
            return false;
        }
        for (let item of setleft)
        {
            if (!setright.has(item))
            {
                return false;
            }
        }
        return true;
    }

    isMatchTagFaces(tagfaces)
    {
        let inputset = new Set(tagfaces);
        let numbers = inputset.size;
        let tagset = new Set();
        for(let tagindex=0;tagindex<this.#tagPapers.length;tagindex++)
        {
            tagset.add(this.#tagPapers[tagindex].getFace());
        }

        if( this.#compareSetEqual(inputset,tagset) )
            return true;
        else
            return false;
    }
}

export default class RubiksCube {
    /* up front right back left down
     * Yellow Red Green White Orange Blue
     * Y      R   G     W     O      B
     * 89     82  71    87    79     66
     */
    #defaultstatus = "YYYYYYYYYRRRRRRRRRGGGGGGGGGOOOOOOOOOBBBBBBBBBWWWWWWWWW";

    #orientationGuide;
    #sixCentralBlock;
    #twelveEdgeBlock;
    #eightCornerBlock;
    #fiftyFourTagPapers;

    constructor(initialstatus) {
        this.reset(initialstatus);
    }

    /*
    * every Rubikscube has 26 generic blocks including 6 central blocks and 12 edge blocks and 8 corner blocks.
    *
    */
    #makeBlankCube()
    {
        let upflank = new Array(9);
        let frontflank = new Array(9);
        let rightflank = new Array(9);
        let backflank = new Array(9);
        let leftflank = new Array(9);
        let downflank = new Array(9);

        upflank[0] = new GenericBlock();
        upflank[1] = new GenericBlock();
        upflank[2] = new GenericBlock();
        upflank[3] = new GenericBlock();
        upflank[4] = new GenericBlock();
        upflank[5] = new GenericBlock();
        upflank[6] = new GenericBlock();
        upflank[7] = new GenericBlock();
        upflank[8] = new GenericBlock();

        frontflank[0] = upflank[6];
        frontflank[1] = upflank[7];
        frontflank[2] = upflank[8];
        frontflank[3] = new GenericBlock();
        frontflank[4] = new GenericBlock();
        frontflank[5] = new GenericBlock();
        frontflank[6] = new GenericBlock();
        frontflank[7] = new GenericBlock();
        frontflank[8] = new GenericBlock();

        rightflank[0] = upflank[8];
        rightflank[1] = upflank[5];
        rightflank[2] = upflank[2];
        rightflank[3] = frontflank[5];
        rightflank[4] = new GenericBlock();
        rightflank[5] = new GenericBlock();
        rightflank[6] = frontflank[8];
        rightflank[7] = new GenericBlock();
        rightflank[8] = new GenericBlock();

        backflank[0] = upflank[2];
        backflank[1] = upflank[1];
        backflank[2] = upflank[0];
        backflank[3] = rightflank[5];
        backflank[4] = new GenericBlock();
        backflank[5] = new GenericBlock();
        backflank[6] = rightflank[8];
        backflank[7] = new GenericBlock();
        backflank[8] = new GenericBlock();

        leftflank[0] = upflank[0];
        leftflank[1] = upflank[3];
        leftflank[2] = upflank[6];
        leftflank[3] = backflank[5];
        leftflank[4] = new GenericBlock();
        leftflank[5] = frontflank[3];
        leftflank[6] = backflank[8];
        leftflank[7] = new GenericBlock();
        leftflank[8] = frontflank[6];
        
        downflank[0] = frontflank[6];
        downflank[1] = frontflank[7];
        downflank[2] = frontflank[8];
        downflank[3] = leftflank[7];
        downflank[4] = new GenericBlock();
        downflank[5] = rightflank[7];
        downflank[6] = leftflank[6];
        downflank[7] = backflank[7];
        downflank[8] = rightflank[8]; 
 
        return {upface:upflank,frontface:frontflank,rightface:rightflank,backface:backflank,leftface:leftflank,downface:downflank};
    }

    reset(savedstatus) {
        if( savedstatus==undefined )
            savedstatus = this.#defaultstatus;

        if( savedstatus.length != 54 )
            savedstatus = this.#defaultstatus;

        this.#sixCentralBlock = new Array();
        this.#twelveEdgeBlock = new Array();
        this.#eightCornerBlock = new Array();
        this.#fiftyFourTagPapers = new Array();

        let sixfaces = this.#makeBlankCube();
        let fiftyfourblocks = new Array().concat(sixfaces.upface,sixfaces.frontface,sixfaces.rightface,sixfaces.backface,sixfaces.leftface,sixfaces.downface);
        for(let colorpos=0;colorpos<54;colorpos++) {
            let centralpos = Math.floor(colorpos/9)*9+4;
            let tagpaper = new TagPaper(savedstatus.charCodeAt(colorpos),savedstatus.charCodeAt(centralpos));
            fiftyfourblocks[colorpos].addOneTagPaper(tagpaper);
            this.#fiftyFourTagPapers.push(tagpaper);
        }

        this.#sixCentralBlock.push(sixfaces.upface[4]);
        this.#sixCentralBlock.push(sixfaces.frontface[4]);
        this.#sixCentralBlock.push(sixfaces.rightface[4]);
        this.#sixCentralBlock.push(sixfaces.backface[4]);
        this.#sixCentralBlock.push(sixfaces.leftface[4]);
        this.#sixCentralBlock.push(sixfaces.downface[4]);

        this.#twelveEdgeBlock.push(sixfaces.upface[1]);
        this.#twelveEdgeBlock.push(sixfaces.upface[3]);
        this.#twelveEdgeBlock.push(sixfaces.upface[5]);
        this.#twelveEdgeBlock.push(sixfaces.upface[7]);
        this.#twelveEdgeBlock.push(sixfaces.frontface[3]);
        this.#twelveEdgeBlock.push(sixfaces.rightface[3]);
        this.#twelveEdgeBlock.push(sixfaces.backface[3]);
        this.#twelveEdgeBlock.push(sixfaces.leftface[3]);
        this.#twelveEdgeBlock.push(sixfaces.downface[1]);
        this.#twelveEdgeBlock.push(sixfaces.downface[3]);
        this.#twelveEdgeBlock.push(sixfaces.downface[5]);
        this.#twelveEdgeBlock.push(sixfaces.downface[7]);

        this.#eightCornerBlock.push(sixfaces.upface[0]);
        this.#eightCornerBlock.push(sixfaces.upface[2]);
        this.#eightCornerBlock.push(sixfaces.upface[6]);
        this.#eightCornerBlock.push(sixfaces.upface[8]);
        this.#eightCornerBlock.push(sixfaces.downface[0]);
        this.#eightCornerBlock.push(sixfaces.downface[2]);
        this.#eightCornerBlock.push(sixfaces.downface[6]);
        this.#eightCornerBlock.push(sixfaces.downface[8]);

        this.#orientationGuide=new DirectionTransformation(sixfaces.upface[4].getFirstTagColor(),
            sixfaces.frontface[4].getFirstTagColor(),
            sixfaces.rightface[4].getFirstTagColor(),
            sixfaces.backface[4].getFirstTagColor(),
            sixfaces.leftface[4].getFirstTagColor(),
            sixfaces.downface[4].getFirstTagColor() );
    }

    /*
     * find a genericblock according 1 or 2 or 3 central face colors
     *
     */
    #findOneGenericBlock(tagfaces)
    {
        let numbers = tagfaces.length;
        if( numbers == 1 )
        {
            /* central block */
            for(let blockindex=0;blockindex<this.#sixCentralBlock.length;blockindex++)
            {
                if( this.#sixCentralBlock[blockindex].isMatchTagFaces(tagfaces) )
                    return this.#sixCentralBlock[blockindex];
            }
        }
        else if(numbers == 2)
        {
            /* edge block */
            for(let blockindex=0;blockindex<this.#twelveEdgeBlock.length;blockindex++)
            {
                if( this.#twelveEdgeBlock[blockindex].isMatchTagFaces(tagfaces) )
                    return this.#twelveEdgeBlock[blockindex];
            }
        }
        else if(numbers ==3)
        {
            /* corner block */
            for(let blockindex=0;blockindex<this.#eightCornerBlock.length;blockindex++)
            {
                if( this.#eightCornerBlock[blockindex].isMatchTagFaces(tagfaces) )
                    return this.#eightCornerBlock[blockindex];
            }
        }

        return undefined;
    }

    #getBlockTagPapers(tagfacesandwhichfacearray)
    {
        let tagpapers = new Array();
     
        for(let countindex=0;countindex<tagfacesandwhichfacearray.length;countindex++)
        {
            let genericblock = this.#findOneGenericBlock(tagfacesandwhichfacearray[countindex].tagfaces);
            tagpapers.push(genericblock.findOneTagPaper(tagfacesandwhichfacearray[countindex].whichface));
        }

        return tagpapers;
    }

    /*
     * get the nine TagPapers on the end face according axisface's central corlor
     *
     */
    #getEndFaceNineTagPapers(axisface,clockwise=true)
    {
        let shifttable = this.#orientationGuide.obtainShiftTableWithAxisFace(axisface,clockwise);
        let tagfacesandwhichfacearray = this.#orientationGuide.formNineTagPapersOnEndFace(shifttable,axisface);

        return this.#getBlockTagPapers(tagfacesandwhichfacearray);
    }

    /*
     * get the twelve TagPapers on the middle layer according axisface's central corlor
     *
     */
    #getMiddleLayerTwelveTagPapers(axisface,clockwise=true)
    {
        let shifttable = this.#orientationGuide.obtainShiftTableWithAxisFace(axisface,clockwise);
        let tagfacesandwhichfacearray = this.#orientationGuide.formSurroundTagPapersOnMiddleLayer(shifttable,axisface);
     
        return this.#getBlockTagPapers(tagfacesandwhichfacearray);
    }

    /*
     * get the twelve TagPapers on the outer layer according axisface's central corlor
     *
     */
    #getOuterLayerTwelveTagPapers(axisface,clockwise=true)
    {
        let shifttable = this.#orientationGuide.obtainShiftTableWithAxisFace(axisface,clockwise);
        let tagfacesandwhichfacearray = this.#orientationGuide.formSurroundTagPapersOnOuterLayer(shifttable,axisface);
     
        return this.#getBlockTagPapers(tagfacesandwhichfacearray);
    }

    /*
     * save the current rubikscube's status to 54 bytes.
     *
     */
    saveStatus()
    {
        let statusstring = new String();
        let sixfacecolors = [this.#orientationGuide.getUpDirection(),
                            this.#orientationGuide.getFrontDirection(),
                            this.#orientationGuide.getRightDirection(),
                            this.#orientationGuide.getBackDirection(),
                            this.#orientationGuide.getLeftDirection(),
                            this.#orientationGuide.getDownDirection() ];

        for(let faceindex=0;faceindex<sixfacecolors.length;faceindex++)
        {
            let tagpapersonface = this.#getEndFaceNineTagPapers(sixfacecolors[faceindex],true);
            for(let tagindex=0;tagindex<tagpapersonface.length;tagindex++)
            {
                statusstring+=String.fromCharCode(tagpapersonface[tagindex].getColor());
            }
        }

        return statusstring;
    }

    /*
     * twist a outer single layer
     *
     */
    #twistOuterSingleLayer(axisface,clockwise=true,multiple=1)
    {
        let shifttable = this.#orientationGuide.obtainShiftTableWithAxisFace(axisface,clockwise);

        /* twist the axis outer layer */
        let tagpapers = this.#getOuterLayerTwelveTagPapers(axisface,clockwise);
        for(let tagindex=0;tagindex<tagpapers.length;tagindex++)
        {
             let newface = this.#orientationGuide.getNextShiftFace(shifttable,tagpapers[tagindex].getFace(),multiple);
             tagpapers[tagindex].changeHostFace(newface);
        }
    }

    /*
     * twist whole double layers
     *
     */
    #twistWholeDoubleLayers(axisface,clockwise=true,multiple=1)
    {
        let opposite = this.#orientationGuide.obtainOppositeDirection(axisface);

        /* twist the opposite single layer */
        this.#twistOuterSingleLayer(opposite,clockwise,multiple);

        /* need extra turn over */
        this.#turnOverEntirely(axisface,clockwise,multiple);
    }

    /*
     * twist middle single layer
     *
     */
    #twistMiddleSingleLayer(axisface,clockwise=true,multiple=1)
    {
        /* twist the outer single layer */
        this.#twistOuterSingleLayer(axisface,!clockwise,multiple);

        /* twist double layers */
        this.#twistWholeDoubleLayers(axisface,clockwise,multiple);
    }

    /*
     * turn over the whole entirely
     *
     */
    #turnOverEntirely(axisface,clockwise=true,multiple=1)
    {
        this.#orientationGuide.turnOverEntirely(axisface,clockwise,multiple);
    }

    operation_R(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getRightDirection();
        this.#twistOuterSingleLayer(axisface,clockwise,multiple);
    }

    operation_L(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getLeftDirection();
        this.#twistOuterSingleLayer(axisface,clockwise,multiple);
    }

    operation_U(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getUpDirection();
        this.#twistOuterSingleLayer(axisface,clockwise,multiple);
    }

    operation_D(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getDownDirection();
        this.#twistOuterSingleLayer(axisface,clockwise,multiple);
    }

    operation_F(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getFrontDirection();
        this.#twistOuterSingleLayer(axisface,clockwise,multiple);
    }

    operation_B(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getBackDirection();
        this.#twistOuterSingleLayer(axisface,clockwise,multiple);
    }

    /* Middle between left and right */
    operation_M(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getRightDirection();
        this.#twistMiddleSingleLayer(axisface,clockwise,multiple);
    }

    /* Equator between up and down */
    operation_E(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getUpDirection();
        this.#twistMiddleSingleLayer(axisface,clockwise,multiple);
    }

    /* Standing between front and back */
    operation_S(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getFrontDirection();
        this.#twistMiddleSingleLayer(axisface,clockwise,multiple);
    }

    operation_x(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getRightDirection();
        this.#turnOverEntirely(axisface,clockwise,multiple);
    }

    operation_y(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getUpDirection();
        this.#turnOverEntirely(axisface,clockwise,multiple);
    }

    operation_z(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getFrontDirection();
        this.#turnOverEntirely(axisface,clockwise,multiple);
    }

    operation_r(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getRightDirection();
        this.#twistWholeDoubleLayers(axisface,clockwise,multiple);
    }

    operation_l(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getLeftDirection();
        this.#twistWholeDoubleLayers(axisface,clockwise,multiple);
    }

    operation_u(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getUpDirection();
        this.#twistWholeDoubleLayers(axisface,clockwise,multiple);
    }

    operation_d(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getDownDirection();
        this.#twistWholeDoubleLayers(axisface,clockwise,multiple);
    }

    operation_f(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getFrontDirection();
        this.#twistWholeDoubleLayers(axisface,clockwise,multiple);
    }

    operation_b(clockwise=true,multiple=1)
    {
        let axisface = this.#orientationGuide.getBackDirection();
        this.#twistWholeDoubleLayers(axisface,clockwise,multiple);
    }
}
