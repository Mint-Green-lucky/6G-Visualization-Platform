import React, { Component } from 'react';

let maxVal = Math.round((20e6 * Math.log2(1 + 50)) / 1000000);
export default class Line extends Component {
    constructor(props) {
        super(props);
        this.state = {
            // Initialize component state
            row: this.props.row, // row
            col: this.props.col, // col
            basestaion: this.props.bs, // bs number
        };
    }

    componentDidMount() {
        // React lifecycle method
        let row = this.state.row;
        let col = this.state.col;
        let basestaion = this.state.basestaion;

        let movingnode = document.getElementById(`r${row}c${col}`);
        // UE

        let bs = document.getElementById(`bs${basestaion}`);
        // BS

        let linestyle = {};

        if (movingnode !== null && bs !== null) {
            linestyle = connect(bs, movingnode, '#ffffff', 30);
            // Calculate connection style
            this.setState({ linestyle: linestyle }); // Save in state
        }
    }

    render() {
        // Render function generates UI elements based on component props and state
        let row = this.props.row;
        let col = this.props.col;
        let basestaion = this.props.bs;
        let power = this.props.power;
        let handoff = this.props.handoff; // To be replaced
        let linestyle = this.state.linestyle;
        let handoffstyle = {}; // To be replaced

        // Check if a connection line needs to be drawn (between base station and mobile node)
        let movingnode = document.getElementById(`r${row}c${col}`);
        let bs = document.getElementById(`bs${basestaion}`);
        if (movingnode !== null && bs !== null) {
            linestyle = connect(bs, movingnode, '#ffffff', 30);
        }
        if (linestyle) {
            if (power < 0) power = 0;
            if (power > 50) power = 50;
            let val = calculateTransmissionRate(power) / 1000000;
            let Color = getBackgroundColor(Math.round(val), 0, maxVal);
            // let ColorSNR = getBackgroundColor(Math.round(power));
            // console.log({1: ColorSNR, 2: Color, maxVal});
            linestyle.backgroundColor = Color;
        }

        // Check if handoff effect needs to be displayed
        if (handoff && movingnode !== null) {
            // To be replaced
            handoffstyle = drawhandoff(movingnode);
        } else {
            handoffstyle = { display: 'none' };
        }

        return (
            <>
                <div style={handoffstyle} className={'handoff'}></div>
                <div style={linestyle}></div>
            </>
        );
    }
}

function drawhandoff(node) {
    // This function calculates and returns an object representing the position and style of the handoff icon
    var nodeOff = getOffset(node);
    var x = nodeOff.left - 0.7 * nodeOff.width;
    var y = nodeOff.top - 90;
    let handoffstyle = {
        // To be replaced
        padding: '0px',
        margin: '0px',
        width: '80px',
        height: '80px',
        position: 'absolute',
        top: y + 'px',
        left: x + 'px',
    };
    return handoffstyle; // To be replaced
}

function connect(div1, div2, color, thickness) {

    // This function calculates the style of the connection line between two DOM elements (e.g., base station and mobile node)
    var off1 = getOffset(div1);
    var off2 = getOffset(div2);

    // the location of bs
    var x1 = off1.left + 0.5 * off1.width;
    var y1 = off1.top + 0.5 * off1.height;

    // the location of moving node
    var x2 = off2.left + 0.5 * off2.width;
    var y2 = off2.top + 0.5 * off2.height;

    // distance
    var length = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));

    // the location of the connect line
    var cx = (x1 + x2) / 2 - length / 2;
    var cy = (y1 + y2) / 2 - thickness / 2;

    // angle
    var angle = Math.atan2(y1 - y2, x1 - x2) * (180 / Math.PI);

    // make hr
    let linestyle = {
        padding: '0px',
        margin: '0px',
        height: thickness + 'px',
        backgroundColor: color,
        lineHeight: '1px',
        position: 'absolute',
        left: cx + 'px',
        top: cy + 'px',
        width: length + 'px',
        transform: 'rotate(' + angle + 'deg)',
        opacity: 0.5,
        borderRadius: '90% 90% 90% 90%',
    };

    return linestyle;
}

function getOffset(el) {

    var rect = el.getBoundingClientRect();
    //A browser-provided API for getting information
    // about an element's boundary rectangle.

    return {
        left: rect.left + window.pageXOffset,
        top: rect.top + window.pageYOffset,
        width: rect.width || el.offsetWidth,
        height: rect.height || el.offsetHeight,
    };
}

function calculateTransmissionRate(newSNR, W = "20e6") {
    return W * Math.log2(1 + newSNR);
}

// Calculate background color based on Transmission Rate
function getBackgroundColor(value, minVal = 0, maxVal = 50) {
    let range = maxVal - minVal;
    let normalized = (value - minVal) / range; // Normalize to 0~1

    let r = 0, g = 0, b = 0;

    if (normalized <= 1 / 6) {
        // Red → Orange
        r = 255;
        g = Math.floor(255 * (normalized * 6));
    } else if (normalized <= 2 / 6) {
        // Orange → Yellow
        r = 255;
        g = Math.floor(165 + (255 - 165) * ((normalized - 1 / 6) * 6));
    } else if (normalized <= 3 / 6) {
        // Yellow → Green
        r = Math.floor(255 * (1 - (normalized - 2 / 6) * 6));
        g = 255;
    } else if (normalized <= 4 / 6) {
        // Green → Cyan
        g = 255;
        b = Math.floor(255 * ((normalized - 3 / 6) * 6));
    } else if (normalized <= 5 / 6) {
        // Cyan → Blue
        g = Math.floor(255 * (1 - (normalized - 4 / 6) * 6));
        b = 255;
    } else {
        // Blue → Purple
        r = Math.floor(255 * ((normalized - 5 / 6) * 6));
        b = 255;
    }

    return `rgb(${r}, ${g}, ${b})`;
}