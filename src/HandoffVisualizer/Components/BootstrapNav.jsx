import React, { Component } from "react";
import { Navbar } from "react-bootstrap";
import "./BootstrapNav.css";
import bsImg from "../img/bs.png";

export default class BootstrapNav extends Component {
    // Create a component containing a navigation bar
    render() {
        // Return the JSX elements rendered by this component
        return (
            <div>
                <Navbar  // Navigation bar component provided by Bootstrap
                    className="bg-black navbrand"
                    expand="md" // Expand on medium-sized devices, indicating responsive design
                    variant="dark" // Set the navigation bar style to dark theme
                    fixed="top" // Used to add styles to the navigation bar (defined in the CSS file)
                    // CSS, used to add styles to the navigation bar (defined in the CSS file)
                >
                   <Navbar.Brand href="#home">
                        <img
                            alt="Brand Logo"
                            src={bsImg}
                            width="50"
                            height="50"
                            id="logo"
                            style={{marginRight:'1rem'}}
                        />
                        Visualization Implementation of Key Technologies in Wireless Communication
Systems
                    </Navbar.Brand>
                </Navbar>
            </div>
        );
    }
}