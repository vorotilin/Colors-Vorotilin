const L = 600;

function colorFromIndex(n) {
    const t = (n - 1) / (2.5 - 1);
    const r = Math.round(0 + t * 255);
    const g = Math.round(191 - t * 191);
    const b = 255;
    return `rgb(${r},${g},${b})`;
}

function snell(n1, n2, thetaDeg) {
    const theta = Math.abs(thetaDeg) * Math.PI / 180;
    const sinTheta2 = (n1 / n2) * Math.sin(theta);
    if (Math.abs(sinTheta2) > 1) return null;
    const refractedAngle = Math.asin(sinTheta2) * 180 / Math.PI;
    return thetaDeg < 0 ? -refractedAngle : refractedAngle;
}

const app = {
    rayCounter: 1,
    angle: 0,
    refIndex1: 1.0,
    refIndex2: 1.0,
    offset: 10,
    hitX: 300,
    hitY: 200,
    L,
    colorFromIndex,
    snell
};