const API_URL = "http://localhost:3000/products";


export async function getProducts() {

    const response = await fetch(API_URL);

    if (!response.ok) {

        throw new Error(
            "No se pudieron obtener los productos"
        );

    }

    return await response.json();
}


export async function createProduct(product) {

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(product)

    });

    if (!response.ok) {

        throw new Error(
            "No se pudo registrar el producto"
        );

    }

    return await response.json();
}


export async function deleteProduct(id) {

    const response = await fetch(
        `${API_URL}/${id}`,
        {
            method: "DELETE"
        }
    );

    if (!response.ok) {

        throw new Error(
            "No se pudo eliminar el producto"
        );

    }

    return true;
}