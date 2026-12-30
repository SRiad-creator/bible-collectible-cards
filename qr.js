// ==================== PURE-JS ISO/IEC 18004 QR CODE SVG GENERATOR ====================
// Zero-dependency Byte-mode QR encoder (Versions 1-10, ECC Level L & M) for crisp offline SVG output.
(function (global) {
    'use strict';

    // Galois Field GF(256) with primitive polynomial 0x11d
    const GF_EXP = new Uint8Array(512);
    const GF_LOG = new Uint8Array(256);
    {
        let x = 1;
        for (let i = 0; i < 255; i++) {
            GF_EXP[i] = x;
            GF_LOG[x] = i;
            x <<= 1;
            if (x & 0x100) x ^= 0x11d;
        }
        for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
    }

    function gfMul(a, b) {
        if (a === 0 || b === 0) return 0;
        return GF_EXP[GF_LOG[a] + GF_LOG[b]];
    }

    function rsGeneratorPoly(degree) {
        let poly = [1];
        for (let i = 0; i < degree; i++) {
            const next = new Array(poly.length + 1).fill(0);
            const factor = GF_EXP[i];
            for (let j = 0; j < poly.length; j++) {
                next[j] ^= poly[j];
                next[j + 1] ^= gfMul(poly[j], factor);
            }
            poly = next;
        }
        return poly;
    }

    function rsComputeEC(data, ecCount) {
        const gen = rsGeneratorPoly(ecCount);
        const rem = new Uint8Array(ecCount);
        for (let i = 0; i < data.length; i++) {
            const factor = data[i] ^ rem[0];
            rem.copyWithin(0, 1);
            rem[ecCount - 1] = 0;
            if (factor !== 0) {
                for (let j = 0; j < ecCount; j++) {
                    rem[j] ^= gfMul(gen[j + 1], factor);
                }
            }
        }
        return rem;
    }

    // Version specs for ECC Level L (format indicator 01) and M (format indicator 00)
    // Each entry: [totalDataCodewords, ecPerBlock, numBlocksGroup1, dataPerBlockG1, numBlocksG2, dataPerBlockG2]
    const VERSION_SPECS = {
        L: [
            null,
            [19,  7,  1, 19, 0,  0], // V1  (21x21)
            [34,  10, 1, 34, 0,  0], // V2  (25x25)
            [55,  15, 1, 55, 0,  0], // V3  (29x29)
            [80,  20, 1, 80, 0,  0], // V4  (33x33)
            [108, 26, 1, 108, 0, 0], // V5  (37x37)
            [136, 18, 2, 68, 0,  0], // V6  (41x41)
            [156, 20, 2, 78, 0,  0], // V7  (45x45)
            [194, 24, 2, 97, 0,  0], // V8  (49x49)
            [232, 30, 2, 116, 0, 0], // V9  (53x53)
            [274, 18, 2, 68, 2, 69]  // V10 (57x57)
        ],
        M: [
            null,
            [16,  10, 1, 16, 0,  0], // V1
            [28,  16, 1, 28, 0,  0], // V2
            [44,  26, 1, 44, 0,  0], // V3
            [64,  18, 2, 32, 0,  0], // V4
            [86,  24, 2, 43, 0,  0], // V5
            [108, 16, 4, 27, 0,  0], // V6
            [124, 18, 4, 31, 0,  0], // V7
            [154, 22, 2, 38, 2, 39], // V8
            [182, 22, 3, 36, 2, 37], // V9
            [216, 26, 4, 43, 1, 44]  // V10
        ]
    };

    const ALIGNMENT_CENTERS = [
        null,
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50]
    ];

    const VERSION_INFO_BITS = {
        7:  0x07C94,
        8:  0x085BC,
        9:  0x09A99,
        10: 0x0A4D3
    };

    const FORMAT_LEVEL_BITS = { L: 0b01, M: 0b00 };

    function computeFormatBits(level, mask) {
        const data = (FORMAT_LEVEL_BITS[level] << 3) | mask;
        let rem = data << 10;
        for (let i = 14; i >= 10; i--) {
            if ((rem >> i) & 1) rem ^= (0x537 << (i - 10));
        }
        return ((data << 10) | rem) ^ 0x5412;
    }

    function utf8Bytes(str) {
        if (typeof TextEncoder !== 'undefined') {
            return Array.from(new TextEncoder().encode(str));
        }
        const bytes = [];
        for (let i = 0; i < str.length; i++) {
            const c = str.charCodeAt(i);
            if (c < 0x80) bytes.push(c);
            else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
            else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
        }
        return bytes;
    }

    function buildCodewords(bytes, version, level) {
        const [totalData, ecPerBlock, g1Count, g1Size, g2Count, g2Size] = VERSION_SPECS[level][version];
        const bits = [];
        const pushBits = (val, len) => {
            for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
        };

        // Byte mode indicator (0100) + character count (8 bits for V1-9, 16 bits for V10+)
        pushBits(0b0100, 4);
        pushBits(bytes.length, version >= 10 ? 16 : 8);
        for (const b of bytes) pushBits(b, 8);

        const maxBits = totalData * 8;
        // Terminator (up to 4 zero bits)
        pushBits(0, Math.min(4, maxBits - bits.length));
        // Pad to byte boundary
        while (bits.length % 8 !== 0) bits.push(0);

        const dataCW = [];
        for (let i = 0; i < bits.length; i += 8) {
            let val = 0;
            for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
            dataCW.push(val);
        }
        // Pad codewords 0xEC, 0x11
        let padToggle = 0;
        while (dataCW.length < totalData) {
            dataCW.push(padToggle ? 0x11 : 0xEC);
            padToggle ^= 1;
        }

        // Split into RS blocks
        const dataBlocks = [];
        const ecBlocks = [];
        let offset = 0;
        for (let i = 0; i < g1Count; i++) {
            const blk = dataCW.slice(offset, offset + g1Size);
            offset += g1Size;
            dataBlocks.push(blk);
            ecBlocks.push(rsComputeEC(blk, ecPerBlock));
        }
        for (let i = 0; i < g2Count; i++) {
            const blk = dataCW.slice(offset, offset + g2Size);
            offset += g2Size;
            dataBlocks.push(blk);
            ecBlocks.push(rsComputeEC(blk, ecPerBlock));
        }

        // Interleave data codewords, then EC codewords
        const finalCW = [];
        const maxDataLen = Math.max(g1Size, g2Size);
        for (let i = 0; i < maxDataLen; i++) {
            for (const blk of dataBlocks) {
                if (i < blk.length) finalCW.push(blk[i]);
            }
        }
        for (let i = 0; i < ecPerBlock; i++) {
            for (const ec of ecBlocks) finalCW.push(ec[i]);
        }
        return finalCW;
    }

    function createMatrix(text, level = 'L') {
        const bytes = utf8Bytes(text);
        let version = 1;
        for (; version <= 10; version++) {
            const [totalData] = VERSION_SPECS[level][version];
            const headerBits = 4 + (version >= 10 ? 16 : 8);
            if (bytes.length * 8 + headerBits <= totalData * 8) break;
        }
        if (version > 10) version = 10;

        const size = version * 4 + 17;
        const modules = Array.from({ length: size }, () => new Int8Array(size));
        const isFunction = Array.from({ length: size }, () => new Uint8Array(size));

        const setFunc = (r, c, dark) => {
            if (r < 0 || r >= size || c < 0 || c >= size) return;
            modules[r][c] = dark ? 1 : 0;
            isFunction[r][c] = 1;
        };

        // Finder patterns + separators
        const drawFinder = (tr, tc) => {
            for (let dr = -1; dr <= 7; dr++) {
                for (let dc = -1; dc <= 7; dc++) {
                    const r = tr + dr, c = tc + dc;
                    if (r < 0 || r >= size || c < 0 || c >= size) continue;
                    const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
                    const dark = dist !== 2 && dist !== 4;
                    setFunc(r, c, dark);
                }
            }
        };
        drawFinder(0, 0);
        drawFinder(0, size - 7);
        drawFinder(size - 7, 0);

        // Timing patterns
        for (let i = 8; i < size - 8; i++) {
            setFunc(6, i, i % 2 === 0);
            setFunc(i, 6, i % 2 === 0);
        }

        // Alignment patterns
        const centers = ALIGNMENT_CENTERS[version];
        for (const r of centers) {
            for (const c of centers) {
                if (isFunction[r][c]) continue;
                for (let dr = -2; dr <= 2; dr++) {
                    for (let dc = -2; dc <= 2; dc++) {
                        setFunc(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
                    }
                }
            }
        }

        // Dark module
        setFunc(size - 8, 8, true);

        // Reserve format info areas
        for (let i = 0; i <= 8; i++) {
            if (!isFunction[8][i]) setFunc(8, i, false);
            if (!isFunction[i][8]) setFunc(i, 8, false);
        }
        for (let i = size - 8; i < size; i++) {
            setFunc(8, i, false);
            if (i >= size - 7) setFunc(i, 8, false);
        }

        // Version info for V7+
        if (version >= 7) {
            const vbits = VERSION_INFO_BITS[version];
            for (let i = 0; i < 18; i++) {
                const bit = ((vbits >> i) & 1) === 1;
                const a = Math.floor(i / 3);
                const b = size - 11 + (i % 3);
                setFunc(a, b, bit);
                setFunc(b, a, bit);
            }
        }

        // Place data bits in zigzag
        const codewords = buildCodewords(bytes, version, level);
        let bitIdx = 0;
        const totalBits = codewords.length * 8;
        let upward = true;
        for (let right = size - 1; right >= 1; right -= 2) {
            if (right === 6) right = 5;
            for (let vert = 0; vert < size; vert++) {
                const r = upward ? size - 1 - vert : vert;
                for (let j = 0; j < 2; j++) {
                    const c = right - j;
                    if (!isFunction[r][c]) {
                        let dark = 0;
                        if (bitIdx < totalBits) {
                            dark = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
                            bitIdx++;
                        }
                        modules[r][c] = dark;
                    }
                }
            }
            upward = !upward;
        }

        // Evaluate 8 masks and pick lowest penalty
        const maskFns = [
            (r, c) => (r + c) % 2 === 0,
            (r, c) => r % 2 === 0,
            (r, c) => c % 3 === 0,
            (r, c) => (r + c) % 3 === 0,
            (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
            (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
            (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
            (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
        ];

        const applyFormat = (grid, mask) => {
            const bits = computeFormatBits(level, mask);
            for (let i = 0; i <= 5; i++) grid[8][i] = (bits >> (14 - i)) & 1;
            grid[8][7] = (bits >> 8) & 1;
            grid[8][8] = (bits >> 7) & 1;
            grid[7][8] = (bits >> 6) & 1;
            for (let i = 9; i < 15; i++) grid[14 - i][8] = (bits >> (14 - i)) & 1;
            for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = (bits >> i) & 1;
            for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = (bits >> (14 - i)) & 1;
        };

        const scorePenalty = (grid) => {
            let penalty = 0;
            // Rule 1: adjacent modules in row/col
            for (let r = 0; r < size; r++) {
                let runRow = 1, runCol = 1;
                for (let c = 1; c < size; c++) {
                    if (grid[r][c] === grid[r][c - 1]) {
                        runRow++;
                        if (runRow === 5) penalty += 3;
                        else if (runRow > 5) penalty += 1;
                    } else runRow = 1;

                    if (grid[c][r] === grid[c - 1][r]) {
                        runCol++;
                        if (runCol === 5) penalty += 3;
                        else if (runCol > 5) penalty += 1;
                    } else runCol = 1;
                }
            }
            // Rule 2: 2x2 blocks
            for (let r = 0; r < size - 1; r++) {
                for (let c = 0; c < size - 1; c++) {
                    const v = grid[r][c];
                    if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
                        penalty += 3;
                    }
                }
            }
            // Rule 4: dark ratio balance
            let dark = 0;
            for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) dark += grid[r][c];
            const pct = (dark * 100) / (size * size);
            penalty += Math.floor(Math.abs(pct - 50) / 5) * 10;
            return penalty;
        };

        let bestGrid = null;
        let bestScore = Infinity;
        for (let m = 0; m < 8; m++) {
            const fn = maskFns[m];
            const g = modules.map((row, r) => {
                const copy = new Int8Array(row);
                for (let c = 0; c < size; c++) {
                    if (!isFunction[r][c] && fn(r, c)) copy[c] ^= 1;
                }
                return copy;
            });
            applyFormat(g, m);
            const s = scorePenalty(g);
            if (s < bestScore) {
                bestScore = s;
                bestGrid = g;
            }
        }

        return { size, grid: bestGrid };
    }

    function toSVG(text, opts = {}) {
        const level = opts.level || 'L';
        const fg = opts.fg || '#1a1a2e';
        const bg = opts.bg || '#ffffff';
        const margin = opts.margin !== undefined ? opts.margin : 2;
        const { size, grid } = createMatrix(text, level);
        const total = size + margin * 2;
        const paths = [];
        for (let r = 0; r < size; r++) {
            let c = 0;
            while (c < size) {
                if (grid[r][c]) {
                    const start = c;
                    while (c < size && grid[r][c]) c++;
                    paths.push(`M${start + margin},${r + margin}h${c - start}v1h-${c - start}z`);
                } else {
                    c++;
                }
            }
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${total}" height="${total}" fill="${bg}"/><path d="${paths.join('')}" fill="${fg}"/></svg>`;
    }

    global.BibleQR = { createMatrix, toSVG };
})(window);
