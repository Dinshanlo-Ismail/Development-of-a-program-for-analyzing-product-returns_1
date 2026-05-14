if(localStorage.getItem("auth") !== "true") {
    window.location.href = "login.html";
}

const returns =
    JSON.parse(localStorage.getItem("returns")) || [];

document.getElementById("totalReturns").innerText =
    returns.length;

let bad = 0;
let delivery = 0;
let error = 0;
let reject = 0;

returns.forEach(item => {

    if(item.reason === "Брак") {
        bad++;
    }

    if(item.reason === "Ошибка при доставке") {
        delivery++;
    }

    if(item.reason === "Ошибка комплектации") {
        error++;
    }

    if(item.reason === "Отказ клиента") {
        reject++;
    }

});

document.getElementById("badReturns").innerText =
    bad;

document.getElementById("deliveryReturns").innerText =
    delivery;

document.getElementById("errorReturns").innerText =
    error;

document.getElementById("rejectReturns").innerText =
    reject;

new Chart(
    document.getElementById("returnsChart"),
    {

        type: "bar",

        data: {

            labels: [
                "Брак",
                "Ошибка при доставке",
                "Ошибка комплектации",
                "Отказ клиента"
            ],

            datasets: [{
                label: "Возвраты",

                data: [
                    bad,
                    delivery,
                    error,
                    reject
                ]
            }]
        }
    }
);