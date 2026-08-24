let fruits = [
    { id: 1, title: 'Яблоки', price: 20, img: 'https://e1.edimdoma.ru/data/ingredients/0000/2374/2374-ed4_wide.jpg?1487746348' },
    { id: 2, title: 'Апельсины', price: 30, img: 'https://chef.ru/wp-content/uploads/oranges-273024_1920-1620x1080.jpg' },
    { id: 3, title: 'Манго', price: 40, img: 'https://media.tenor.com/ccBRmyiJTAgAAAAe/mangomemes-discord.png' },
]

const toHTML = oneFruit => /*html*/`
    <div class="col">
        <div class="card">
            <img class="card-img-top" style="height: 300px;"
                src='${oneFruit.img}'>
            <div class="card-body">
                <h5 class="card-title">${oneFruit.title}</h5>
                <a href="#" class="btn btn-primary" data-btn = 'price' data-id = ${oneFruit.id}>Посмотреть цену</a>
                <a href="#" class="btn btn-danger" data-btn = 'remove' data-id = ${oneFruit.id}>Удалить</a>
            </div>
        </div>
    </div>
`

function render() {
    const html = fruits.map(toHTML).join('');
    document.getElementById("fruits").innerHTML = html;
}

render();


const checkPriceModal = $.modal({
    title: 'Цена на товар',
    closable: true,
    width: '600px',
    footerButtons: [
        {
            text: 'Закрыть', type: 'primary', handler() {
                checkPriceModal.close();
            }
        }
    ]
});


document.addEventListener('click', event => {
    if (
        !event.target.matches('.btn-primary') &&
        !event.target.matches('.btn-danger')
    ) return;


    event.preventDefault();
    const btnType = event.target.dataset.btn;

    const fruitID = +event.target.dataset.id;
    const fruit = fruits.find(f => f.id === fruitID);

    if (btnType === 'price') {
        checkPriceModal.setContent(`
            <p>Цена на ${fruit.title}: <strong>${fruit.price}$</strong></p>
            `);
        checkPriceModal.open();
    } else if (btnType === 'remove') {
        $.confirm({
            title: "Вы уверены?",
            content: `<p>Вы удаляете: <strong>${fruit.title}</strong></p>`,
        }).then(() => {
            fruits = fruits.filter(f => f.id !== fruitID);
            render();
        }).catch(() => {
            console.log('qq')
        })

    };

});

