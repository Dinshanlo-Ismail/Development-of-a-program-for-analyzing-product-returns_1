const returns =
    JSON.parse(localStorage.getItem("returns")) || [];

let reject = 0;
let error = 0;
let bad = 0;
let damage = 0;

returns.forEach(item => {

    if(item.reason === "Отказ клиента") {
        reject++;
    }

    if(item.reason === "Ошибка комплектации") {
        error++;
    }

    if(item.reason === "Брак") {
        bad++;
    }

    if(item.reason === "Ошибка при доставке") {
        damage++;
    }

});

new Chart(
    document.getElementById("reportChart"),
    {

        type: "pie",

        data: {

            labels: [
                "Отказ клиента",
                "Ошибка комплектации",
                "Брак",
                "Ошибка при доставке"
            ],

            datasets: [{
                label: "Причины возвратов",

                data: [
                    reject,
                    error,
                    bad,
                    damage
                ]
            }]
        }

    }
);