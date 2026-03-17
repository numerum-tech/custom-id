"use strict";
var cryptoRandom = require("math-random");

// Human-friendly alphabets: digits for ref-like segments, letters for name/email.
// CSPRNG is used so IDs are unguessable and collision-resistant.
var HUMAN_DIGITS = "0123456789";
var HUMAN_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function idGenerate() {
    var length =
        arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 12;
    var scope =
        arguments.length > 1 && arguments[1] !== undefined
            ? arguments[1]
            : HUMAN_LETTERS + HUMAN_DIGITS;
    if (typeof length !== "number") throw new Error("length must be a number");
    if (typeof scope !== "string") throw new Error("scope must be a string");
    var str = "";
    var l = scope.length;

    for (var i = 0; i < length; i++) {
        str += scope.charAt(Math.floor(cryptoRandom() * l));
    }

    return str;
}

module.exports = function customId(customId) {
    if (typeof customId === "undefined") {
        throw new Error(
            "Custom Id expects an object as the argument. Make sure all values of that object are string."
        );
    }
    let length = customId.randomLength || 2;
    // uniqueId is accepted for backward compatibility but no longer used; entropy comes from CSPRNG.
    // Numeric segments use digits only: readable and standard for payment/bill refs.
    let firstId = idGenerate(length, HUMAN_DIGITS);
    let lastId = idGenerate(length, HUMAN_DIGITS);

    if (customId.name) {
        var name = idGenerate(
            length,
            customId.name.replace(/[^a-zA-Z0-9]/g, "").toString() || ""
        );
    } else {
        var name = idGenerate(length, HUMAN_LETTERS);
    }

    if (customId.email) {
        var email = idGenerate(
            length,
            customId.email.replace(/[^a-zA-Z0-9]/g, "").toString() || ""
        );
    } else {
        var email = idGenerate(length, HUMAN_LETTERS);
    }

    let prefix = customId.prefix ? customId.prefix : '';
    let sufix = customId.sufix ? customId.sufix : '';

    if (customId.alphaFirst === true) {
        var result = prefix + name + firstId + email + lastId + sufix;
    } else {
        var result = prefix + firstId + name + lastId + email + sufix;
    }

    if (customId.lowerCase) {
        return result.toLowerCase();
    } else {
        return result.toUpperCase();
    }
};
