import React, { Component } from "react";
import Data from "./Data"; // Make sure the path is correct

export default class Plots extends Component {
    constructor(props) {
        super(props);
        this.state = {
            timeStep: 0,
            snrValues: [],
            transmissionRates: [],
            plrValues: [],
            mseValues: []
        };
    }

render() {
        return (
                    <Data/>
        );
    }
}


