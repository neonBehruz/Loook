// ================= SELECTORS =================
let customerList = document.querySelector(".customers-list"),
    foodsSelect = document.querySelector("#foodsSelect"),
    orderList = document.querySelector(".orders-list"),
    clientIdEl = document.querySelector("#clientId"),
    customerNameEl = document.querySelector("#userHeader"),

    userAddForm = document.querySelector("#userAdd"),
    usernameInput = document.querySelector("#usernameInput"),
    telephoneInput = document.querySelector("#telephoneInput"),

    foodsForm = document.querySelector("#foodsForm"),
    foodsCountInput = document.querySelector("#foodsCount");

let activeUserId = 1;

// ================= USERS =================
function renderUsers() {
    customerList.innerHTML = "";

    users.forEach(user => {
        const [li, span, a] = createElement("li", "span", "a");

        li.className = "customer-item";
        span.className = "customer-name";
        a.className = "customer-phone";

        span.textContent = user.userName;
        a.textContent = user.contact;
        a.href = `tel:${user.contact}`;

        if (user.userId === activeUserId) {
            li.classList.add("active");
        }

        li.addEventListener("click", () => {
            activeUserId = user.userId;
            clientIdEl.textContent = user.userId;
            customerNameEl.textContent = user.userName;
            renderUsers();
            renderOrders(activeUserId);
        });

        li.append(span, a);
        customerList.append(li);
    });
}

// ================= FOODS =================
function renderFoods() {
    foodsSelect.innerHTML = "";
    foods.forEach(food => {
        const [option] = createElement("option");
        option.value = food.foodId;
        option.textContent = food.foodName;
        foodsSelect.append(option);
    });
}

// ================= ORDERS =================
function renderOrders(userId) {
    orderList.innerHTML = "";

    let userOrders = orders.filter(o => o.userId === userId);

    if (!userOrders.length) {
        orderList.innerHTML = "<li>Buyurtma yo‘q</li>";
        return;
    }

    userOrders.forEach(order => {
        let food = foods.find(f => f.foodId === order.foodId);
        if (!food) return;

        const [li, img, div, name, count] =
            createElement("li", "img", "div", "span", "span");

        li.className = "order-item";
        img.src = `./img/${food.foodImg}`;

        name.className = "order-name";
        count.className = "order-count";

        name.textContent = food.foodName;
        count.textContent = `x${order.count}`;

        div.append(name, count);
        li.append(img, div);
        orderList.append(li);
    });
}

// ================= ADD USER =================
userAddForm.addEventListener("submit", e => {
    e.preventDefault();

    let name = usernameInput.value.trim();
    let phone = telephoneInput.value.trim();

    if (!name || !phone) return;

    let newUser = {
        userId: users.length ? users[users.length - 1].userId + 1 : 1,
        userName: name,
        contact: phone
    };

    users.push(newUser);

    usernameInput.value = "";
    telephoneInput.value = "";

    activeUserId = newUser.userId;
    clientIdEl.textContent = newUser.userId;
    customerNameEl.textContent = newUser.userName;

    renderUsers();
    renderOrders(activeUserId);
});

// ================= ADD ORDER =================
foodsForm.addEventListener("submit", e => {
    e.preventDefault();

    let foodId = Number(foodsSelect.value);
    let count = Number(foodsCountInput.value);

    if (!foodId || count <= 0) return;

    let existOrder = orders.find(
        o => o.userId === activeUserId && o.foodId === foodId
    );

    if (existOrder) {
        existOrder.count += count;
    } else {
        orders.push({
            userId: activeUserId,
            foodId,
            count
        });
    }

    foodsCountInput.value = "";
    renderOrders(activeUserId);
});

// ================= INIT =================
function init() {
    activeUserId = users[0].userId;
    clientIdEl.textContent = activeUserId;
    customerNameEl.textContent = users[0].userName;

    renderUsers();
    renderFoods();
    renderOrders(activeUserId);
}

init();
