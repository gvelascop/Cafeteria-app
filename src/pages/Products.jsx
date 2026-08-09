import { useState } from "react";

import Navbar from "../components/Navbar";

import ProductCard from "../components/ProductCard";

import ProductForm from "../components/ProductForm";

import {
    useProducts
} from "../context/ProductContext";


export default function Products() {

    const {
        products,
        loading,
        error,
        removeProduct
    } = useProducts();


    const [deleteLoading, setDeleteLoading] =
        useState(null);

    const [message, setMessage] =
        useState("");


    function handleProductCreated() {

        setMessage(
            "Producto registrado correctamente."
        );

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });

    }


    async function handleDelete(id) {

        const confirmed = window.confirm(
            "¿Está seguro de que desea eliminar este producto?"
        );


        if (!confirmed) {

            return;

        }


        try {

            setDeleteLoading(id);

            setMessage("");


            await removeProduct(id);


            setMessage(
                "Producto eliminado correctamente."
            );


        } catch (error) {

            // El contexto controla el error

        } finally {

            setDeleteLoading(null);

        }

    }


    return (

        <div className="main-container">


            <Navbar />


            <div className="container py-5">


                {/* ============================
                    ENCABEZADO
                ============================ */}

                <div className="page-header text-center">

                    <h1>

                        🍽️ Productos del menú

                    </h1>

                    <p className="lead">

                        Administra los productos
                        disponibles en la cafetería

                    </p>

                </div>


                {/* ============================
                    MENSAJE
                ============================ */}

                {message && (

                    <div
                        className="alert alert-success alert-dismissible fade show"
                        role="alert"
                    >

                        <strong>
                            ¡Listo!
                        </strong>{" "}

                        {message}

                        <button
                            type="button"
                            className="btn-close"
                            onClick={() =>
                                setMessage("")
                            }
                        />

                    </div>

                )}


                {/* ============================
                    ERROR
                ============================ */}

                {error && (

                    <div
                        className="alert alert-danger"
                        role="alert"
                    >

                        <strong>
                            Error:
                        </strong>{" "}

                        {error}

                    </div>

                )}


                {/* ============================
                    FORMULARIO
                ============================ */}

                <div className="form-card">

                    <div className="card-body">

                        <h3 className="form-title">

                            ➕ Registrar nuevo producto

                        </h3>

                        <ProductForm
                            onProductCreated={
                                handleProductCreated
                            }
                        />

                    </div>

                </div>


                {/* ============================
                    PRODUCTOS
                ============================ */}

                <div className="products-header">

                    <h2>

                        Productos disponibles

                    </h2>

                    <span className="products-count">

                        {products.length} productos

                    </span>

                </div>


                {/* ============================
                    LOADING
                ============================ */}

                {loading && (

                    <div className="loading-container">

                        <div
                            className="spinner-border text-primary"
                            role="status"
                        />

                        <p>

                            Cargando productos...

                        </p>

                    </div>

                )}


                {/* ============================
                    SIN PRODUCTOS
                ============================ */}

                {!loading &&
                    !error &&
                    products.length === 0 && (

                        <div className="alert alert-info">

                            <strong>
                                No hay productos.
                            </strong>

                            <br />

                            Registra el primer producto
                            utilizando el formulario.

                        </div>

                    )
                }


                {/* ============================
                    LISTADO
                ============================ */}

                {!loading &&
                    products.length > 0 && (

                        <div className="row">

                            {products.map(
                                (product) => (

                                    <ProductCard

                                        key={product.id}

                                        product={product}

                                        onDelete={
                                            handleDelete
                                        }

                                        deleting={
                                            deleteLoading ===
                                            product.id
                                        }

                                    />

                                )
                            )}

                        </div>

                    )
                }

            </div>

        </div>

    );

}