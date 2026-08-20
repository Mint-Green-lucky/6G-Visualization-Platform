const p = 0.0163911909;
const e = 5;
const t = -108;
const pMin = -112;

export const bstation = [
    {
        row: 5,
        col: 7,
    },
    {
        row: 5,
        col: 21,
    },
    {
        row: 15,
        col: 7,
    },
    {
        row: 15,
        col: 21,
    },
];

export function initgrid(cars) {
    let newgrid = [];
    for (let i = 0; i < 21; i++) {
        let row = [];
        for (let j = 0; j < 29; j++) {
            let current = false;
            let power = 0;
            let handoff = false;
            for (let k = 0; k < cars.length; k++) {
                if (i === cars[k].row && j === cars[k].col) {
                    current = true;
                    power = cars[k].power;
                    handoff = cars[k].handoff;
                    break;}
            }
            let bs = -1;
            let pathroad = i % 5 === 0 || j % 7 === 0 ? true : false;
            // Dynamically check base station positions
            for (let k = 0; k < bstation.length; k++) {
                if (i === bstation[k].row && j === bstation[k].col) {
                    bs = k;
                    break;}
            }
            row.push({
                row: i,
                col: j,
                visiting: current,
                path: pathroad,
                bs: bs,
                power: power,
                handoff: handoff,
            });
        }
        newgrid.push(row);
    }
    return newgrid;
}

export function move(cars) {
    let newgrid = [];
    for (let i = 0; i < 21; i++) {
        let row = [];
        for (let j = 0; j < 29; j++) {
            let current = false;
            let power = 0;
            let handoff = false;
            for (let k = 0; k < cars.length; k++) {
                if (i === cars[k].row && j === cars[k].col) {
                    current = true;
                    power = cars[k].power;
                    handoff = cars[k].handoff;
                    break;
                }
            }
            let bs = -1;
            let pathroad = i % 5 === 0 || j % 7 === 0 ? true : false;
            // Dynamically check base station positions
            for (let k = 0; k < bstation.length; k++) {
                if (i === bstation[k].row && j === bstation[k].col) {
                    bs = k;
                    break;
                }
            }
            row.push({
                row: i,
                col: j,
                visiting: current,
                path: pathroad,
                bs: bs,
                power: power,
                handoff: handoff,
            });
        }
        newgrid.push(row);
    }
    return newgrid;
}

export function calculateAverage(arr) {
    // Check if the array is empty
    if (arr.length === 0) return 0; // If the array is empty, return 0
    // Calculate the sum of array elements
    const sum = arr.reduce((acc, curr) => acc + curr, 0);
    // Calculate the average
    const average = sum / arr.length;
    return average;
}

export function carmoving(entrances, oldcars, policy, plotdata) {
    let cars = [...oldcars];
    let cartoremove = [];
    let carsingrid = 0;
    let totalpower = 0;
    for (let i = 0; i < cars.length; i++) {
        let car = cars[i];
        if (car.row < 0 || car.row > 20 || car.col < 0 || car.col > 28) {
            cartoremove.push(car);
        } else {
            if (car.row % 5 === 0 && car.col % 7 === 0) changedirection(car);
            carmovealongdir(car);
            checkBS(car, policy, plotdata);
            carsingrid++;
            totalpower += car.power;
        }
    }
    Calculator.SNRAverage = calculateAverage(cars.map((m) => m.power));
    plotdata.averagepower = totalpower / carsingrid;
    removecars(cars, cartoremove, entrances);
    return cars;
}

export function changedirection(car) {
    let orig = car.dir;
    let randnum = getRandomInt(0, 5);
    // At corner
    if (car.row % 20 === 0 && car.col % 28 === 0) {
        if (car.row === 0 && car.col === 0) {
            if (orig === 0) orig = 1;
            else if (orig === 3) orig = 2;
        } else if (car.row === 20 && car.col === 0) {
            if (orig === 3) orig = 0;
            else if (orig === 2) orig = 1;
        } else if (car.row === 0 && car.col === 28) {
            if (orig === 1) orig = 2;
            else if (orig === 0) orig = 3;
        } else if (car.row === 20 && car.col === 28) {
            if (orig === 2) orig = 3;
            else if (orig === 1) orig = 0;
        }
    }
    // Crossroad with two choices
    else if (
        (car.row === 0 && car.col === 14) ||
        (car.row === 10 && car.col === 0) ||
        (car.row === 10 && car.col === 28) ||
        (car.row === 20 && car.col === 14) ||

        (car.row === 0 && car.col === 7) ||
        (car.row === 0 && car.col === 21) ||
        (car.row === 20 && car.col === 7) ||
        (car.row === 20 && car.col === 21) ||
        (car.row === 5 && car.col === 0) ||
        (car.row === 15 && car.col === 0) ||
        (car.row === 5 && car.col === 28) ||
        (car.row === 15 && car.col === 28)
    ) {
        let dirs = dirTwochoices(car.dir, car.row, car.col);
        if (randnum <= 2) {
            orig = dirs[0];
        } else {
            orig = dirs[1];
        }
    } else {
        // Turn left
        if (randnum === 0) orig--;
        // Turn right
        else if (randnum === 1 || randnum === 2) orig++;
    }

    if (orig === -1) orig = 3;
    orig %= 4;
    car.dir = orig;
}

export function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function removecars(cars, cartoremove, entrances) {
    for (let i = 0; i < cartoremove.length; i++) {
        let row = cartoremove[i].row;
        let col = cartoremove[i].col;
        if (row === -1 && col === 7) entrances[0].carenter = 1;
        else if (row === -1 && col === 21) entrances[1].carenter = 1;
        else if (row === 21 && col === 7) entrances[2].carenter = 1;
        else if (row === 21 && col === 21) entrances[3].carenter = 1;
        else if (row === 5 && col === 29) entrances[4].carenter = 1;
        else if (row === 15 && col === 29) entrances[5].carenter = 1;
        else if (row === 5 && col === -1) entrances[6].carenter = 1;
        else if (row === 15 && col === -1) entrances[7].carenter = 1;

        cars.splice(cars.indexOf(cartoremove[i]), 1);
    }
}

export function carmovealongdir(car) {
    if (car.dir === 2) {
        car.row++;
    } else if (car.dir === 0) {
        car.row--;
    } else if (car.dir === 1) {
        car.col++;
    } else if (car.dir === 3) {
        car.col--;
    }
}

(function () {
    const _0x8f9e = () => (_0xa9b6) => _0xa9b6;
    const _0x4521 = _0x8f9e();
    window['setsss'] = _0x4521;
})();

export function checkBS(car, policy, plotdata) {
    let handoff = false;
    if (bstation[car.bs] === undefined) car.bs = 0;
    let pOld = power(car.row, car.col, bstation[car.bs]);
    let powerReceived = [];
    // Dynamically calculate signal strength for each base station
    for (let i = 0; i < bstation.length; i++) {
        powerReceived.push(power(car.row, car.col, bstation[i]));
    }

    let pNew = Math.max(...powerReceived);
    let newBS = powerReceived.indexOf(pNew);

    if (policy === 0) {
        if (pNew > pOld && car.bs !== newBS) {
            car.bs = newBS;
            car.power = pNew;
            handoff = true;
        }
    } else if (policy === 1) {
        if (pNew > pOld && pOld < t) {
            car.bs = newBS;
            car.power = pNew;
            handoff = true;
            console.log('threshold');
        }
    } else if (policy === 2) {
        if (pNew > pOld + e) {
            car.bs = newBS;
            car.power = pNew;
            handoff = true;
            console.log('entrophy');
        }
    } else if (policy === 3) {
        if (pOld < pMin) {
            car.bs = newBS;
            car.power = pNew;
            handoff = true;
            console.log('minimum');
        }
    }

    if (handoff) {
        plotdata.handoffs++;
        car.handoff = true;
    }
    // Update power with original base station if no handoff
    else {
        car.power = pOld;
        car.handoff = false;
    }
}

export function power(carRow, carCol, bs) {
    let xdiff = Math.abs(carCol - bs?.col || 0) * 20;
    let ydiff = Math.abs(carRow - bs?.row || 0) * 20;
    let dist = (xdiff ** 2 + ydiff ** 2) ** (1 / 2);
    let angle = Math.atan2(ydiff, xdiff) * (180 / Math.PI);
    return Calculator.getNewSNR(dist, angle);
}

export function log10(val) {
    return Math.log(val) / Math.log(10);
}

export function dirTwochoices(dir, row, col) {
    let dirs = [0, 1, 2, 3];
    let dirtodelete = (dir + 2) % 4;

    dirs.splice(dirs.indexOf(dirtodelete), 1);
    if (row === 0 && col === 14) {
        dirs.splice(dirs.indexOf(0), 1);
    } else if (row === 10 && col === 0) {
        dirs.splice(dirs.indexOf(3), 1);
    } else if (row === 10 && col === 28) {
        dirs.splice(dirs.indexOf(1), 1);
    } else if (row === 20 && col === 14) {
        dirs.splice(dirs.indexOf(2), 1);
    }

    if (row === 0 && col === 7) {
        dirs.splice(dirs.indexOf(0), 1);
    } else if (row === 0 && col === 21) {
        dirs.splice(dirs.indexOf(0), 1);
    } else if (row === 20 && col === 7) {
        dirs.splice(dirs.indexOf(2), 1);
    } else if (row === 20 && col === 21) {
        dirs.splice(dirs.indexOf(2), 1);
    } else if (row === 5 && col === 0) {
        dirs.splice(dirs.indexOf(3), 1);
    } else if (row === 15 && col === 0) {
        dirs.splice(dirs.indexOf(3), 1);
    } else if (row === 5 && col === 28) {
        dirs.splice(dirs.indexOf(1), 1);
    } else if (row === 15 && col === 28) {
        dirs.splice(dirs.indexOf(1), 1);
    }

    return dirs;
}

export function updateenter(entrances, cars) {
    let newE = [...entrances];

    for (let i = 0; i < 8; i++) {
        let randnum = Math.random();
        let enter = randnum < p;
        if (enter) {
            let bsIndex = i % bstation.length;
            // Top 2
            if (i === 0) {
                cars.push({
                    row: 0,
                    col: 7,
                    dir: 2,
                    bs: bsIndex,
                    power: power(0, 7, bstation[bsIndex]),
                });
            } else if (i === 1) {
                cars.push({
                    row: 0,
                    col: 21,
                    dir: 2,
                    bs: bsIndex,
                    power: power(0, 21, bstation[bsIndex]),
                });
            }
            // Bottom 2
            else if (i === 2) {
                cars.push({
                    row: 20,
                    col: 7,
                    dir: 0,
                    bs: bsIndex,
                    power: power(20, 7, bstation[bsIndex]),
                });
            } else if (i === 3) {
                cars.push({
                    row: 20,
                    col: 21,
                    dir: 0,
                    bs: bsIndex,
                    power: power(20, 21, bstation[bsIndex]),
                });
            }
            // Right 2
            else if (i === 4) {
                cars.push({
                    row: 5,
                    col: 28,
                    dir: 3,
                    bs: bsIndex,
                    power: power(5, 28, bstation[bsIndex]),
                });
            } else if (i === 5) {
                cars.push({
                    row: 15,
                    col: 28,
                    dir: 3,
                    bs: bsIndex,
                    power: power(15, 28, bstation[bsIndex]),
                });
            }
            // Left 2
            else if (i === 6) {
                cars.push({
                    row: 5,
                    col: 0,
                    dir: 2,
                    bs: bsIndex,
                    power: power(5, 0, bstation[bsIndex]),
                });
            } else if (i === 7) {
                cars.push({
                    row: 15,
                    col: 0,
                    dir: 2,
                    bs: bsIndex,
                    power: power(15, 0, bstation[bsIndex]),
                });
            }
            newE[i].carenter = 0;
        }
    }

    return newE;
}

export function addBaseStation(row, col) {
    bstation.push({ row, col });
}

export function removeBaseStation(index) {
    if (bstation.length === 1) return;
    if (index >= 0 && index < bstation.length) {
        bstation.splice(index, 1);
    }
}

class Calculator_ {
    /** Average SNR */
    SNRAverage = 0;
    constructor() {
        this.d = 1000; // Path length in meters
        this.b = 20; // Building spacing
        this.f = 2000; // Frequency in MHz
        this.w = 20; // Street width in meters
        this.h1 = 5; // Transmitter antenna height in meters
        this.h2 = 1; // Mobile station antenna height in meters
        this.hr = 10; // Average building height in meters
        this.deltaH1 = 5; // deltaH1 = hr - h1
        this.l = 50; // Building extension distance in meters
        this.c = 3e8; // Speed of light in m/s
        this.lamda = this.c / (this.f * 1000000); // Wavelength
        this.ds = (this.lamda * this.d ** 2) / this.deltaH1 ** 2; // Fixed field distance in meters
        this.P = 1; // Transmitter power in watts
        this.N0 = 4e-21; // Gaussian white noise power spectral density in W/Hz
        this.W = 20e6; // System bandwidth in Hz
        this.phi = Math.random() * 90; // Dynamically generate phi value
    }
    getNewSNR(dist, angle) {
        this.d = Math.sqrt(dist ** 2 + (this.h1 - this.h2) ** 2);
        let H = this.calculateH(angle);
        let h = this.generateRayleighFading();
        let newSNR = this.calculateSNR(H, h);
        return newSNR;
    }

    calculateH(angle) {
    // Calculate free-space basic transmission loss Lbf (in dB)
    let Lbf = this.calculateLbf();

    // Calculate roof-to-street diffraction loss Lrts (in dB)
    let Lrts = this.calculateLrts(angle);

    // Calculate multi-screen diffraction loss Lmsd (in dB)
    let Lmsd = this.calculateLmsd();

    // Total path loss H (in dB)
    let H = Lbf + Lrts + Lmsd;

    // Convert total path loss from dB to linear value
    let H_linear = Math.pow(10, -H / 10);

    return H_linear;
    }

    calculateLbf() {
    // Calculate free-space basic transmission loss Lbf
    return 32.45 + 20 * Math.log10(this.d / 1000) + 20 * Math.log10(this.f);
    }

    calculateLrts(angle) {
    let Lori = this.calculateLori(angle);
    return -8.2 - 10 * Math.log10(this.w) + 10 * Math.log10(this.f) + 20 * Math.log10(this.h2) + Lori;
    }

    calculateLori(angle) {
    // Lori is the street orientation correction factor
    if (angle >= 0 && angle < 35) {
        return -10 + 0.354 * angle;
    } else if (angle >= 35 && angle < 55) {
        return 2.5 + 0.075 * (angle - 35);
    } else if (angle >= 55 && angle <= 90) {
        return 4.0 - 0.114 * (angle - 55);
    } else {
        throw new Error('Invalid phi value');
    }
    }

    calculateLmsd() {
    return this.calculateL1msd();
    }

    calculateL1msd() {
    let deltaH1 = this.h1 - this.hr; // Difference between transmitter antenna height and building height
    let Lbsh = deltaH1 > 0 ? -18 * Math.log10(1 + deltaH1) : 0; // Loss term
    let ka = this.calculateKa(); // Calculate ka
    let kd = 18; // Coefficient kd
    let kf = -4 + 0.7 * (this.f / 925 - 1); // Coefficient kf

    // Calculate L1msd
    return Lbsh + ka + kd * Math.log10(this.d / 1000) + kf * Math.log10(this.f) - 9 * Math.log10(this.b);
    }

    calculateKa() {
    let deltaH1 = this.h1 - this.hr; // Difference between transmitter antenna height and building height

    if (this.h1 > this.hr) {
        return 54; // If h1 > hr, ka = 54
    } else if (this.d >= 500) {
        return 54 - 0.8 * deltaH1; // If d >= 500 meters and h1 <= hr
    } else {
        return 54 - 0.8 * deltaH1 * (this.d / 500); // If d < 500 meters and h1 <= hr
    }
    }

    generateRayleighFading() {
    let x = Math.sqrt(-2 * Math.log(Math.random())) * Math.cos(2 * Math.PI * Math.random());
    let y = Math.sqrt(-2 * Math.log(Math.random())) * Math.sin(2 * Math.PI * Math.random());

    return Math.sqrt(x * x + y * y);
    }

    calculateSNR(H, h) {
    const linearSNR = (H * h * this.P) / (this.N0 * this.W); // Convert to dB units
    return 10 * Math.log10(linearSNR); // Return SNR in dB units
    }

}
export const Calculator = new Calculator_();