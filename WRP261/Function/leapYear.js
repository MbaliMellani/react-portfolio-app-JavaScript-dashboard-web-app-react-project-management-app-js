
const isLeapYear = function(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
};


const years = [2012, 2009];

years.forEach(year => {
    if (isLeapYear(year)) {
        console.log(`${year} was a leap year`);
    } else {
        console.log(`${year} was not a leap year`);
    }
});
