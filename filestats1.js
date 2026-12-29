const fs = require('node:fs');

fs.stat('C:/Users/keert/OneDrive/Desktop/Node js/text', (err, stats) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log(stats);
});