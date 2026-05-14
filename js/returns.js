let returns =
    JSON.parse(localStorage.getItem("returns")) || [];

function addReturn() {

    const product =
        document.getElementById("product").value;

    const category =
        document.getElementById("category").value;

    const reason =
        document.getElementById("reason").value;

    const date =
        document.getElementById("date").value;

    if(product === "" || date === "") {
        return;
    }

    returns.push({
        product,
        category,
        reason,
        date
    });

    localStorage.setItem(
        "returns",
        JSON.stringify(returns)
    );

    renderTable();
}

function deleteReturn(index) {

    returns.splice(index, 1);

    localStorage.setItem(
        "returns",
        JSON.stringify(returns)
    );

    renderTable();
}

function renderTable() {

    const table =
        document.getElementById("table");

    const search =
        document.getElementById("search")
        .value
        .toLowerCase();

    const dateFrom =
        document.getElementById("dateFrom").value;

    const dateTo =
        document.getElementById("dateTo").value;

    const sortDate =
        document.getElementById("sortDate").value;

    table.innerHTML = "";

    let filtered = [...returns];

    // 🔍 Поиск
    filtered = filtered.filter(item =>
        item.product
            .toLowerCase()
            .includes(search)
    );

    // 📅 Фильтр по диапазону дат
    if(dateFrom !== "") {

        filtered = filtered.filter(item =>
            item.date >= dateFrom
        );
    }

    if(dateTo !== "") {

        filtered = filtered.filter(item =>
            item.date <= dateTo
        );
    }

    // 🔃 Сортировка
    filtered.sort((a, b) => {

        if(sortDate === "new") {
            return new Date(b.date) -
                   new Date(a.date);
        }

        return new Date(a.date) -
               new Date(b.date);
    });

    filtered.forEach((item, index) => {

        table.innerHTML += `
            <tr>
                <td>${item.product}</td>
                <td>${item.category}</td>
                <td>${item.reason}</td>
                <td>${item.date}</td>

                <td>
                    <button onclick="deleteReturn(${index})">
                        Удалить
                    </button>
                </td>
            </tr>
        `;
    });
}

renderTable();