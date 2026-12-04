const { readFile } = require('node:fs/promises');

function isTree(x, y, trees) {
    if (x < 0 || x >= trees[0].length || y < 0 || y >= trees.length) {
        return false;
    }

    return trees[y][x] === "#";
}

(async (path) => {
    // gather data
    try {
        // Step one: Get the text from the file.
        const text = await readFile(path, 'utf8');

        // Step two: parse the text into an array of arrays.
        let row = 0;
        let trees = [[]];
        for (let pos = 0; pos < text.length; pos++) {
            let currentChar = text.charAt(pos);
            switch (currentChar) {
                case "\n":
                    trees.push([]);
                    row += 1;
                    break;
                case ".":
                case "#":
                    trees[row].push(currentChar);
                    break;
                default:
                    console.error("Unknown character in text.");
            }
        }

        const height = trees.length;
        const width = trees[0].length;
        let squareCount = 0;

        // Notice that the trees indexes are in the order [y][x].
        for (let y = 0; y < height - 1; y++) {
            for (let x = 0; x < width - 1; x++) {
                if (isTree(x, y, trees)) {
                    for (let squareSize = 1; x + squareSize < width && y + squareSize < height; squareSize++) {
                        if (trees[y + squareSize][x] === "#"
                        && trees[y][x + squareSize] === "#"
                        && trees[y + squareSize][x + squareSize] === "#") {
                            squareCount++;
                        }
                    }
                }
            }
        }

        console.log("The number of grid-aligned squares found is ", squareCount);

        let generalSquares = 0;

        // Count the number of squares that start with one line
        for (let y1 = 0; y1 < height - 1; y1++) {
            for (let x1 = 0; x1 < width - 1; x1++) {
                if (isTree(x1, y1, trees)) {
                    for (let y2 = y1; y2 < height; y2++) {
                        for (let x2 = 0; x2 < width; x2++) {
                            if (y1 < y2 || (y2 === y1 && x1 < x2)) {
                                if (isTree(x2, y2, trees)) {
                                    // We have one line of the square. Let's compute the other two lines.

                                    const x3 = x2 + (y2 - y1);
                                    const y3 = y2 - (x2 - x1);

                                    const x4 = x1 + (y2 - y1);
                                    const y4 = y1 - (x2 - x1);

                                    // (console.log("(", x1, y1, ") (", x2, y2, ") (", x3, y3, ") (", x4, y4, ")");

                                    if ((y1 < y3 || (y1 === y3 && x1 < x3))
                                        && (y1 < y4 || (y1 === y4 && x1 < x4))
                                        && isTree(x3, y3, trees) && isTree(x4, y4, trees)) {
                                        generalSquares += 1;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        console.log("The number of general squares is ", generalSquares);


    } catch (err) {
        console.error('Error reading file:', err);
    }
})("trees.txt");


