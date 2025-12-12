let history = document.getElementById("history");
let current = document.getElementById("current");
let currenExpression = "";



function addNumber(num) {
    if (currenExpression.length >= 15) {return;}

    if (num === ".") {
        let lastnumber = currenExpression.split(/[\+\-\*\/]/).pop();

        if (lastnumber.includes(".")) {
            return;
        }
    }

    currenExpression += num;
    current.innerText = currenExpression;
}

function addOpr(op) {
    if (currenExpression === "") {return;}
    const oprator = ['+', '-', '*', '/'];
    const lastChar = currenExpression.slice(-1);
    if (oprator.includes(lastChar)) {
        currenExpression = currenExpression.slice(0,-1);
    }
    if (currenExpression.length >= 15) {return;}

    currenExpression += op;
    current.innerText = currenExpression;
}

function clearAll() {
currenExpression = "";
history.innerText= "";
current.innerText = "0";
}

function calculate () {
    try {
    let expression = currenExpression;
    let result = eval(expression);

    if (result.toString().length > 15){
        result = parseFloat(result.toPrecision(10));
    }

    history.innerText = expression + "=";
    current.innerText = result.toString();
    } catch {
        result.innerText = "error";
    }
}
