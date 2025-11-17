const products = [
    {
        name: 'Croissant',
        price: '$2.50',
        image: 'images/croissant.jpg'
    },
    {
        name: 'Macarons',
        price: '$1.50',
        image: 'images/macarons.jpg'
    },
    {
        name: 'Cupcake',
        price: '$3.00',
        image: 'images/cupcake.jpg'
    },
    {
        name: 'Baguette',
        price: '$4.00',
        image: 'images/baguette.jpg'
    }
];

const reviews = [
    {
        author: 'Jane Doe',
        text: 'The best croissants in town! So flaky and buttery.'
    },
    {
        author: 'John Smith',
        text: 'I love the macarons here. They have so many flavors to choose from.'
    },
    {
        author: 'Peter Jones',
        text: 'The cupcakes are to die for. I highly recommend the red velvet.'
    }
];

const productGrid = document.querySelector('.product-grid');
const reviewGrid = document.querySelector('.reviews');

products.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.price}</p>
        </div>
    `;
    productGrid.appendChild(card);
});

reviews.forEach(review => {
    const card = document.createElement('div');
    card.classList.add('review-card');
    card.innerHTML = `
        <p>"${review.text}"</p>
        <p class="author">- ${review.author}</p>
    `;
    reviewGrid.appendChild(card);
});
