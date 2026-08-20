import React, { useEffect, useState } from 'react';
import createPlotlyComponent from 'react-plotly.js/factory';
import Plotly from 'plotly.js/dist/plotly-cartesian';
import { Calculator } from '../../utils.mjs';
import './Data.css';

const Plot = createPlotlyComponent(Plotly);

function calculateTransmissionRate(newSNR, W) {
    return W * Math.log2(1 + newSNR);
}

function calculatePLR(newSNR, a_n = 0.5, g_n = 0.1, y_pn = 0.2) {
    if (newSNR < y_pn && newSNR > 0) {
        return 1;
    } else {
        return a_n * Math.exp(-g_n * newSNR);
    }
}

// Generate Gaussian random numbers with specified mean and standard deviation
function generateGaussianRandom(mean = 0, stdDev = 1) {
    let u = 0,
        v = 0;
    while (u === 0) u = Math.random(); // Converting [0,1) to (0,1)
    while (v === 0) v = Math.random();
    let num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);

    // Adjust mean and standard deviation
    num = num * stdDev + mean;
    return num;
}

export default function DataVisualizer() {
    let [timeStep, setTimeStep] = useState(0); // Time counter
    let [snrValues, setSNRValues] = useState([]); // Store SNR values
    let [transmissionRates, setTransmissionRates] = useState([]); // Store transmission rates
    let [plrValues, setPLRValues] = useState([]); // Store PLR values
    let [mseValues, setMSEValues] = useState([]); // Store MSE values

    useEffect(() => {
        let interval = setInterval(() => {
            let newSNR = Calculator.SNRAverage;

            // Transmission rate
            let transmissionRate = calculateTransmissionRate(newSNR, Calculator.W) / 1000000;

            // Packet loss rate
            let plr = calculatePLR(newSNR, 0.5, 0.1, 0.2); // Reduce g_n value to make exponential decay less steep

            // Noise
            let mse = generateGaussianRandom(-30, 5); // Mean of -30dB, standard deviation of 5dB

            setSNRValues((prev) => [...prev, newSNR]);
            setTransmissionRates((prev) => [...prev, transmissionRate]);
            setPLRValues((prev) => [...prev, plr]); // Update PLR data
            setMSEValues((prev) => [...prev, mse]);
            setTimeStep((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="datacontainer">
            {/* SNR Plot */}
            <div className="plotlycontainer" style={{ width: '100%', height: '150px' }}>
                <Plot
                    data={[
                        {
                            x: Array.from({ length: timeStep }, (_, i) => i), // Time as x-axis
                            y: snrValues,
                            type: 'line',
                            name: 'SNR',
                            marker: { color: '#fff394' },
                        },
                    ]}
                    layout={{
                        title: 'SNR Over Time',
                        xaxis: { title: 'Time Step', title_standoff: 10 },
                        yaxis: { title: 'SNR (db)' }, // Use logarithmic scale to better display SNR
                        autosize: false,
                        width: 300,
                        height: 130,
                        margin: { t: 30, r: 30, b: 40, l: 50, pad: 0 },
                    }}
                    config={{ displayModeBar: false }}
                />
            </div>

            {/* Transmission Rate Plot */}
            <div className="plotlycontainer" style={{ width: '100%', height: '150px' }}>
                <Plot
                    data={[
                        {
                            x: Array.from({ length: timeStep }, (_, i) => i),
                            y: transmissionRates,
                            type: 'line',
                            name: 'Transmission Rate',
                            marker: { color: '#ff7373' },
                        },
                    ]}
                    layout={{
                        title: 'Transmission Rate Over Time',
                        xaxis: { title: 'Time Step', title_standoff: 10 },
                        yaxis: { title: 'Rate (Mbps)' },
                        autosize: false,
                        width: 300,
                        height: 130,
                        margin: { t: 30, r: 30, b: 40, l: 50, pad: 0 },
                    }}
                    config={{ displayModeBar: false }}
                />
            </div>

            {/* Packet Loss Rate Plot */}
            <div className="plotlycontainer" style={{ width: '100%', height: '150px' }}>
                <Plot
                    data={[
                        {
                            x: Array.from({ length: timeStep }, (_, i) => i),
                            y: plrValues,
                            type: 'line',
                            name: 'Packet Loss Rate',
                            marker: { color: '#ff9f59' },
                        },
                    ]}
                    layout={{
                        title: 'Packet Loss Rate Over Time',
                        xaxis: { title: 'Time Step', title_standoff: 10 },
                        yaxis: { title: 'Loss Rate (%)' },
                        autosize: false,
                        width: 300,
                        height: 130,
                        margin: { t: 30, r: 30, b: 40, l: 50, pad: 0 },
                    }}
                    config={{ displayModeBar: false }}
                />
            </div>

            {/* Channel Prediction Plot */}
            <div className="plotlycontainer" style={{ width: '100%', height: '150px' }}>
                <Plot
                    data={[
                        {
                            x: Array.from({ length: timeStep }, (_, i) => i),
                            y: mseValues,
                            type: 'line',
                            name: 'Channel Prediction MSE',
                            marker: { color: '#fff394' },
                        },
                    ]}
                    layout={{
                        title: 'Channel Prediction MSE Over Time',
                        xaxis: { title: 'Time Step', title_standoff: 10 },
                        yaxis: { title: 'MSE (dB)' },
                        // yaxis: { title: "MSE (dB)", range: [-40, -20] },
                        autosize: false,
                        width: 300,
                        height: 130,
                        margin: { t: 30, r: 30, b: 40, l: 50, pad: 0 },
                    }}
                    config={{ displayModeBar: false }}
                />
            </div>
        </div>
    );
}