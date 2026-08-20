import React, { Component } from 'react';
import Node from './Node'; // Network
import Line from './Line'; // Car path

export default class Simulation extends Component {
    // Define and export a React class component named Simulation
    render() {
        // Render method, responsible for rendering the component's UI
        let grid = this.props.grid; // Get grid data from the parent component
        let cars = this.props.cars; // Get car data from the parent component
        let entrances = this.props.entrances; // Get entrance data from the parent component

        return (
            <div className="simcontainer">
                <div className="simulation">
                    <div className="board">
                        {grid.map((row, i) => {
                            // Iterate through each row of the grid
                            return (
                                <div className="roww" key={i}>
                                    {row.map((node, ii) => {
                                        return (
                                            <Node // Render a Node component, passing relevant information for each node
                                                key={ii}
                                                row={node.row} // Current node's row
                                                col={node.col} // Current node's column
                                                visiting={node.visiting} // Whether the node is being visited
                                                path={node.path} // Whether the node is on the path
                                                bs={node.bs} // Base station ID
                                                power={node.power} // Current node's power
                                                handoff={node.handoff} // Whether handoff is needed
                                            ></Node>
                                        );
                                    })}
                                </div>
                            );
                        })}
                        <div>
                            {/* Create a container to display entrances */}
                            {entrances.map((e, i) => {
                                // Iterate through entrance data
                                let entering = -1; // Define a variable to represent the entering state
                                if (e.carenter === 0) entering = 0; // If no car is entering, set entering state to 0
                                else if (e.carenter === 1) entering = 1; // If a car is entering, set entering state to 1
                                e.carenter = -1; // Reset the entrance's carenter state to -1
                                return (<></>);
                            })}
                        </div>
                    </div>
                    <div>
                        {cars.map((car, i) => {
                            return (
                                <Line // Render a Line component to display the car path
                                    key={i}
                                    row={car.row} // Car's row
                                    col={car.col} // Car's column
                                    bs={car.bs} // Car's base station ID
                                    power={car.power}
                                    handoff={car.handoff} // Car's handoff state
                                ></Line>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }
}