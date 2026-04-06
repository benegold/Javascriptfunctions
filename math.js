const express = require('express')

function add(a, b){
    return a + b;
}

function subtract(a, b){
    return a - b;
}


//export default { add, subtract};

module.exports = { add, subtract };