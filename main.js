// 1
function Compare(a, b) {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
}

// 2
function factorial(n) {
    if (n < 0) return null;
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

// 3
function bigNum(a, b, c) {
    return Number(`${a}${b}${c}`);
}

// 4
function pryamokutnik(w, h = w) { 
    return w * h;
}

// 5
function perf(num) {
    let sum = 0;
    for (let i = 1; i <= num / 2; i++) {
        if (num % i === 0) sum += i;
    }
    return sum === num;
}

// 6
function pRange(min, max) {
    for (let i = min; i <= max; i++) {
        if (perf(i)) console.log(i);
    }
}

// 7
function time(hours, minutes = 0, seconds = 0) {
    function pad(n) {
        return n.toString().padStart(2, '0');
    }
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

// 8
function Sec(hours, minutes, seconds) {
    return hours * 3600 + minutes * 60 + seconds;
}

// 9
function tim(totalSeconds) {
    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;

    return time(hours, minutes, seconds); 
}
// 10
function dateDifference(h1, m1, s1, h2, m2, s2) {
    const t1 = Sec(h1, m1, s1);
    const t2 = Sec(h2, m2, s2);

    const diff = Math.abs(t1 - t2);
    return tim(diff);
}

console.log(Compare(3, 5));                
console.log(factorial(5));
console.log(bigNum(1, 4, 9));              
console.log(pryamokutnik(5, 10));         
console.log(perf(28));
pRange(1, 30);
console.log(time(9, 5, 3)); 
console.log(Sec(1, 1, 1));   
console.log(tim(3661));
console.log(dateDifference(10, 0, 0, 12, 30, 0)); 
