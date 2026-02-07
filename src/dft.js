
// Structure for a Complex number: { re, im }

/**
 * Calculates the Discrete Fourier Transform regarding the input signal x.
 * @param {Array<{re: number, im: number}>} x - Input signal (array of complex numbers)
 * @returns {Array<{freq: number, amp: number, phase: number, re: number, im: number}>} - Fourier coefficients
 */
function dft(x) {
    const X = [];
    const N = x.length;

    for (let k = 0; k < N; k++) {
        let sumRe = 0;
        let sumIm = 0;

        for (let n = 0; n < N; n++) {
            const phi = (2 * Math.PI * k * n) / N;
            const cosPhi = Math.cos(phi);
            const sinPhi = Math.sin(phi);

            // Euler's formula: e^(-ix) = cos(x) - i*sin(x)
            sumRe += x[n].re * cosPhi + x[n].im * sinPhi;
            sumIm += x[n].im * cosPhi - x[n].re * sinPhi;
        }

        sumRe = sumRe / N;
        sumIm = sumIm / N;

        const freq = k;
        const amp = Math.sqrt(sumRe * sumRe + sumIm * sumIm);
        const phase = Math.atan2(sumIm, sumRe);

        X[k] = { re: sumRe, im: sumIm, freq, amp, phase };
    }

    return X.sort((a, b) => b.amp - a.amp);
}
