
    let tax = 0,  income = 15e3

    if (income <= 100000) {
        tax = income * 10;
    }else if (income <= 200000) {
        tax = (100000 * 0.10) + ((income-100000 *0.15));
    }else if(income <= 500000) {
        tax = (100000 * 0.10) + (100000 * 0.15) + ((income - 200000) * 0.20);
    }else {
        tax = (100000 * 0.10) + (100000 * 0.15) + (300000 * 0.20) + ((income - 500000) * 0.30);
    }


console.log("Tax: "+ tax);