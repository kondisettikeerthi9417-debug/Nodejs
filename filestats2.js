const fs = require('node:fs');

fs.stat('./text', (err, stats) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log("Is it a file:", stats.isFile());
    console.log("Is it a directory:", stats.isDirectory());
    console.log("Is it a symbolic link:", stats.isSymbolicLink());
    console.log("File size:", stats.size, "bytes");
});