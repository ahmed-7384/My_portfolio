function countOdds(low, high) {
    return Math.floor((high + 1) / 2) - Math.floor(low / 2);
}

let low = 8;
let high = 22;

console.log(countOdds(low, high)); 