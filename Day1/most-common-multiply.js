const { readFile } = require('node:fs/promises');

(async (path) => {
    // gather data
    try {
        // Step one: Gather data.

        const data = await readFile(path, 'utf8');

        // Step two: Split data by new lines.
        const splittedData = data.split('\n');

        // Step three: Count the elements
        let counter = new Map();

        for (const key of splittedData) {
            if (key.length > 2) {
                if (counter.has(key)) {
                    counter.set(key, counter.get(key) + 1)
                } else {
                    counter.set(key, 1)
                }
            }
        }

        let product = 1
        for (const [key, value] of counter) {
            if (value > 5) { // Found by experimentation....
                product *= key;
            }
        }

        console.log("Most common multiply");
        console.log(product);

        // And the least-common
        product = 1
        for (const [key, value] of counter) {
            if (value < 3) { // Found by experimentation....
                console.log(key, value)
                product *= key;
            }
        }

        console.log("Least common multiply");
        console.log(product);

    } catch (err) {
        console.error('Error reading file:', err);
    }
})("input.txt");
