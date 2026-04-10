// Exercise 1

function calculateOddSum() {
    var min = parseInt(document.getElementById("minVal").value);
    var max = parseInt(document.getElementById("maxVal").value);
    var resultBox = document.getElementById("oddResult");

    if (isNaN(min) || isNaN(max)) {
        resultBox.innerHTML = "Please enter valid numbers.";
        return;
    }
    if (min > max) {
        resultBox.innerHTML = "Min must be less than or equal to Max.";
        return;
    }

    var sum = 0;
    var oddNumbers = [];

    for (var i = min; i <= max; i++) {
        if (i % 2 !== 0) {
            sum += i;
            oddNumbers.push(i);
        }
    }

    if (oddNumbers.length === 0) {
        resultBox.innerHTML = "No odd numbers found in range [" + min + ", " + max + "].";
    } else {
        resultBox.innerHTML =
            " " + oddNumbers.join(" + ") + " = <strong>" + sum + "</strong>";
    }
}

// Exercise 2

$(document).ready(function () {

    var alignStates = ["left", "center", "right"];
    var alignIndex  = 0;

    $("#btnAlign").click(function () {
        alignIndex = (alignIndex + 1) % alignStates.length;
        var newAlign = alignStates[alignIndex];
        $("#mainContent").css("text-align", newAlign);
        $("#alignState").text("current: " + newAlign);
    });

    $("#btnColor").click(function () {
        $("#rightBox, #leftBox").toggleClass("color-active");
        var isActive = $("#rightBox, #leftBox").hasClass("color-active");
        $("#colorState").text(isActive ? "current: changed" : "current: original");
    });

});