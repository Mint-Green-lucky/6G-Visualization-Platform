import React, { Component } from 'react';
import BootstrapNav from './Components/BootstrapNav';
import './Handoff.css';
import Icons from './Components/Icons';
import Simulation from './Components/Simulation';
import Plots from './Components/Plots';
import ListBox from './Components/ListBox';
import ListBoxUE from './Components/ListBoxUE';
import { initgrid, move, carmoving, power,  bstation,Calculator,calculateAverage } from '../utils.mjs';

let policyobj = { policy: 0 };
let plotdata = { handoffs: 0, averagepower: -103 };
let running = 0;

export default class Handoff extends Component {
    constructor() {
        super();

        this.state = {
            grid: [],
            cars: [
                //0:top, 1:right, 2:down, 3:left
                {
                    row: 5,
                    col: 0,
                    dir: 1,
                    bs: 0 % bstation.length,
                    power: power(5, 0, bstation[0 % bstation.length]),
                    handoff: false,
                },
                {
                    row: 5,
                    col: 28,
                    dir: 3,
                    bs: 1 % bstation.length,
                    power: power(5, 28, bstation[1 % bstation.length]),
                    handoff: false,
                },
                {
                    row: 15,
                    col: 0,
                    dir: 1,
                    bs: 2 % bstation.length,
                    power: power(15, 0, bstation[2 % bstation.length]),
                    handoff: false,
                },
                {
                    row: 15,
                    col: 28,
                    dir: 3,
                    bs: 3 % bstation.length,
                    power: power(15, 28, bstation[3 % bstation.length]),
                    handoff: false,
                },
            ],
            entrances: [
                {
                    row: 0,
                    col: 7,
                    arrowdir: 2,
                    carenter: -1,
                },
                {
                    row: 0,
                    col: 21,
                    arrowdir: 2,
                    carenter: -1,
                },
                {
                    row: 20,
                    col: 7,
                    arrowdir: 0,
                    carenter: -1,
                },
                {
                    row: 20,
                    col: 21,
                    arrowdir: 0,
                    carenter: -1,
                },
                {
                    row: 5,
                    col: 28,
                    arrowdir: 3,
                    carenter: -1,
                },
                {
                    row: 15,
                    col: 28,
                    arrowdir: 3,
                    carenter: -1,
                },
                {
                    row: 5,
                    col: 0,
                    arrowdir: 1,
                    carenter: -1,
                },
                {
                    row: 15,
                    col: 0,
                    arrowdir: 1,
                    carenter: -1,
                },
            ],
        };
        Calculator.SNRAverage=calculateAverage(this.state.cars.map(m=>m.power));
    }

    componentDidMount() {
        let newgrid = initgrid(this.state.cars);

        this.setState({ grid: newgrid });
        let grid = this.state.grid;
        let cars = this.state.cars;
        let entrances = this.state.entrances;
        return (
            <div>
                <BootstrapNav></BootstrapNav>
                <div className="maincontent">
                    <div className="descontainer">
                            <div className="button" onClick={() => this.handleClick()}>
                                <div style={{ color: '#fff' }}>Visualize</div>
                            </div>
                            <Icons></Icons>
                        </div>
                    </div>
                    <Simulation key={new Date().getTime()} grid={grid} cars={cars} entrances={entrances}></Simulation>
                <footer className="footer">
                    <div>©️BUPT_Mint-Green</div>
                    <div>All rights reserved.</div>
                </footer>
            </div>
        );
    }

    handleClick() {
        if (running === 1) {
            running = 0;
            clearInterval(window.intervalid);
        } else {
            running = 1;
            window.intervalid = setInterval(() => {
                // let newentrances = updateenter(this.state.entrances, this.state.cars);
                let newcars = carmoving(this.state.entrances, this.state.cars, policyobj.policy, plotdata);
                let newgrid = move(this.state.cars);
                this.setState({
                    grid: newgrid,
                    cars: newcars,
                    // entrances: newentrances,
                });
            }, 600);
        }
    }

    refreshState() {
        let newgrid = move(this.state.cars);
        this.setState({ grid: newgrid});
    }

    render() {
        let grid = this.state.grid;
        let cars = this.state.cars;
        let entrances = this.state.entrances;
        window.onresize=() => {
            let newgrid = move(this.state.cars);
            this.setState({ grid: newgrid});
        };
        return (
            <div>
                <BootstrapNav></BootstrapNav>
                <div className="maincontent">
                    <div className="descontainer">
                        <div className="description">
                            <div className="goalcontainer" style={{ padding: '0.01rem 0' }}>
                                <div className="intro goal">Fun Area</div>
                                <div className="intro intropower" style={{ paddingTop: '0.1rem' }}>
                                    <ListBox onClick={()=>this.refreshState()} />
                                </div>
                                <div className="intro introhandoffs" style={{ paddingTop: '0.2rem' }}>
                                    <ListBoxUE cars={this.state.cars} onClick={()=>this.refreshState()}/>
                                </div>
                            </div>
                            <div className="button" onClick={() => this.handleClick()} style={{marginTop:'1.5rem'}}>
                                <div style={{ color: '#fff' }}>Visualize</div>
                            </div>
                            <Icons></Icons>
                        </div>
                    </div>
                    <Simulation key={new Date().getTime()} grid={grid} cars={cars} entrances={entrances}></Simulation>
                    <Plots cars={cars.length} handoffs={plotdata.handoffs} power={plotdata.averagepower}></Plots>
                </div>
                <footer className="footer">
                    <div>©️BUPT_Mint-Green</div>
                    <div>All rights reserved.</div>
                </footer>
            </div>
        );
    }
}
