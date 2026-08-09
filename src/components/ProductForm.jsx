import { useState } from "react";

import {
    useProducts
} from "../context/ProductContext";


export default function ProductForm({
    onProductCreated
}) {

    const { addProduct } = useProducts();


    const [name, setName] =
        useState("");

    const [description, setDescription] =
        useState("");

    const [price, setPrice] =
        useState("");

    const [category, setCategory] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    async function handleSubmit(e) {

        e.preventDefault();

        setError("");


        if (
            !name.trim() ||
            !description.trim() ||
            !price ||
            !category
        ) {

            setError(
                "Todos los campos son obligatorios."
            );

            return;

        }


        if (Number(price) <= 0) {

            setError(
                "El precio debe ser mayor que 0."
            );

            return;

        }


        const newProduct = {

            name: name.trim(),

            description:
                description.trim(),

            price: Number(price),

            category

        };


        try {

            setLoading(true);


            const product =
                await addProduct(newProduct);


            if (onProductCreated) {

                onProductCreated(product);

            }


            setName("");

            setDescription("");

            setPrice("");

            setCategory("");


        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }

    }


    return (

        <form onSubmit={handleSubmit}>

            {error && (

                <div className="alert alert-danger">

                    {error}

                </div>

            )}


            <div className="row">


                {/* NOMBRE */}

                <div className="col-md-6 mb-3">

                    <label className="form-label fw-semibold">

                        Nombre del producto

                    </label>

                    <input

                        type="text"

                        className="form-control"

                        value={name}

                        onChange={(e) =>
                            setName(
                                e.target.value
                            )
                        }

                        placeholder="Ej: Arepa con queso"

                    />

                </div>


                {/* PRECIO */}

                <div className="col-md-6 mb-3">

                    <label className="form-label fw-semibold">

                        Precio

                    </label>

                    <input

                        type="number"

                        className="form-control"

                        value={price}

                        onChange={(e) =>
                            setPrice(
                                e.target.value
                            )
                        }

                        min="1"

                        placeholder="Ej: 8000"

                    />

                </div>


                {/* CATEGORÍA */}

                <div className="col-md-6 mb-3">

                    <label className="form-label fw-semibold">

                        Categoría

                    </label>

                    <select

                        className="form-select"

                        value={category}

                        onChange={(e) =>
                            setCategory(
                                e.target.value
                            )
                        }

                    >

                        <option value="">

                            Seleccione una categoría

                        </option>

                        <option value="Desayunos">

                            🍳 Desayunos

                        </option>

                        <option value="Almuerzos">

                            🍛 Almuerzos

                        </option>

                        <option value="Bebidas">

                            ☕ Bebidas

                        </option>

                        <option value="Postres">

                            🍰 Postres

                        </option>

                    </select>

                </div>


                {/* DESCRIPCIÓN */}

                <div className="col-12 mb-3">

                    <label className="form-label fw-semibold">

                        Descripción

                    </label>

                    <textarea

                        className="form-control"

                        rows="3"

                        value={description}

                        onChange={(e) =>
                            setDescription(
                                e.target.value
                            )
                        }

                        placeholder="Describe el producto..."

                    />

                </div>


                {/* BOTÓN */}

                <div className="col-12">

                    <button

                        type="submit"

                        className="btn btn-primary"

                        disabled={loading}

                    >

                        {loading ? (

                            <>
                                <span
                                    className="spinner-border spinner-border-sm me-2"
                                />

                                Registrando...

                            </>

                        ) : (

                            <>
                                ➕ Registrar producto
                            </>

                        )}

                    </button>

                </div>

            </div>

        </form>

    );

}