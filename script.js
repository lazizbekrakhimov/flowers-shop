const url = 'https://68f8c3b9deff18f212b762ce.mockapi.io/products';
const products = document.querySelector('#products');
const modal = document.querySelector('.modal');
const addBtn = document.querySelector('.addBtn');
const closeModal = document.querySelector('#close');
const form = document.getElementById('form');
let editId = null;

async function getProducts() {
    try {
        const response = await fetch(url);
        const data = await response.json();

        products.innerHTML = '';
        data.forEach(el => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${el.image}" alt="${el.name}">
            <button class="edit" data-id="${el.id}">Edit</button>
            <button class="delete" data-id="${el.id}">Delete</button>
            <h3>${el.name}</h3>
            <p><b>Price:</b> $${el.price}</p>
            `;
            products.appendChild(card);
        });
    } catch (err) {
        console.error('Error fetching products:', err);
    }
}

getProducts();


addBtn.addEventListener('click', () => {
    modal.classList.remove('_hidden');
    form.reset();
    editId = null;
    form.querySelector('button[type="submit"]').textContent = "Add Flower";
});


closeModal.addEventListener('click', () => {
    modal.classList.add('_hidden');
});


form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const price = document.getElementById('price').value.trim();
    const image = document.getElementById('image').value.trim();

    if (!name || !price || !image) {
        alert("Please fill in all fields.");
        return;
    }

    const productData = { name, price, image };

    try {
        if (editId) {
            await fetch(`${url}/${editId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            });
        } else {
            await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            });
        }

        modal.classList.add('_hidden');
        form.reset();
        editId = null;
        getProducts();
    } catch (err) {
        console.error('Error saving product:', err);
    }
});


products.addEventListener('click', async (e) => {
    const id = e.target.dataset.id;

    if (e.target.classList.contains('delete')) {
        if (confirm('Are you sure you want to delete this product?')) {
            await fetch(`${url}/${id}`, { method: 'DELETE' });
            getProducts();
        }
    }

    if (e.target.classList.contains('edit')) {
        try {
            const res = await fetch(`${url}/${id}`);
            const product = await res.json();

            document.getElementById('name').value = product.name;
            document.getElementById('price').value = product.price;
            document.getElementById('image').value = product.image;

            modal.classList.remove('_hidden');
            form.querySelector('button[type="submit"]').textContent = "Update Flower";
            editId = id;
        } catch (err) {
            console.error('Error editing product:', err);
        }
    }
});