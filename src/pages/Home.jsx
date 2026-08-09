import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import {
    useProducts
} from "../context/ProductContext";


export default function Home() {

    const {
        products,
        loading
    } = useProducts();


    const totalProducts =
        products.length;


    const totalCategories =
        new Set(
            products.map(
                (product) => product.category
            )
        ).size;


    const averagePrice =
        totalProducts > 0

            ? products.reduce(
                (total, product) =>
                    total +
                    Number(product.price),
                0
            ) / totalProducts

            : 0;


    return (

        <div className="main-container">


            <Navbar />


            <div className="container py-5">


                {/* ==================================
                    BIENVENIDA
                ================================== */}

                <div className="row align-items-center mb-5">


                    <div className="col-lg-7">

                        <span className="badge bg-primary mb-3">

                            SISTEMA DE ADMINISTRACIÓN

                        </span>

                        <h1 className="display-5 fw-bold">

                            Bienvenido a la
                            Cafetería Institucional ☕

                        </h1>

                        <p className="lead text-muted mt-3">

                            Administra de forma sencilla
                            los productos disponibles
                            en el menú de la cafetería.

                        </p>


                        <div className="d-flex gap-2 mt-4">

                            <Link
                                to="/productos"
                                className="btn btn-primary"
                            >

                                🍽️ Ver productos

                            </Link>


                            <Link
                                to="/productos"
                                className="btn btn-outline-dark"
                            >

                                ➕ Registrar producto

                            </Link>

                        </div>

                    </div>


                    <div className="col-lg-5 mt-4 mt-lg-0">

                        <div
                            className="card border-0 shadow-lg text-center p-5"
                            style={{
                                borderRadius: "20px"
                            }}
                        >

                            <div
                                style={{
                                    fontSize: "5rem"
                                }}
                            >

                                ☕🍰

                            </div>

                            <h3 className="fw-bold mt-3">

                                Menú institucional

                            </h3>

                            <p className="text-muted mb-0">

                                Productos frescos
                                para nuestra comunidad

                            </p>

                        </div>

                    </div>

                </div>


                {/* ==================================
                    ESTADÍSTICAS
                ================================== */}

                <h3 className="fw-bold mb-4">

                    Resumen

                </h3>


                <div className="row g-4">


                    {/* PRODUCTOS */}

                    <div className="col-md-4">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body p-4">

                                <div
                                    className="d-flex justify-content-between"
                                >

                                    <div>

                                        <p className="text-muted mb-1">

                                            Productos

                                        </p>

                                        <h2 className="fw-bold mb-0">

                                            {loading
                                                ? "..."
                                                : totalProducts
                                            }

                                        </h2>

                                    </div>

                                    <div
                                        className="fs-1"
                                    >

                                        🍽️

                                    </div>

                                </div>

                                <p className="text-muted mt-3 mb-0">

                                    Productos registrados
                                    en el menú

                                </p>

                            </div>

                        </div>

                    </div>


                    {/* CATEGORÍAS */}

                    <div className="col-md-4">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body p-4">

                                <div
                                    className="d-flex justify-content-between"
                                >

                                    <div>

                                        <p className="text-muted mb-1">

                                            Categorías

                                        </p>

                                        <h2 className="fw-bold mb-0">

                                            {loading
                                                ? "..."
                                                : totalCategories
                                            }

                                        </h2>

                                    </div>

                                    <div className="fs-1">

                                        📋

                                    </div>

                                </div>

                                <p className="text-muted mt-3 mb-0">

                                    Categorías disponibles

                                </p>

                            </div>

                        </div>

                    </div>


                    {/* PRECIO PROMEDIO */}

                    <div className="col-md-4">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body p-4">

                                <div
                                    className="d-flex justify-content-between"
                                >

                                    <div>

                                        <p className="text-muted mb-1">

                                            Precio promedio

                                        </p>

                                        <h2 className="fw-bold mb-0">

                                            {loading

                                                ? "..."

                                                : `$${Math.round(
                                                    averagePrice
                                                ).toLocaleString(
                                                    "es-CO"
                                                )}`

                                            }

                                        </h2>

                                    </div>

                                    <div className="fs-1">

                                        💰

                                    </div>

                                </div>

                                <p className="text-muted mt-3 mb-0">

                                    Valor promedio del menú

                                </p>

                            </div>

                        </div>

                    </div>

                </div>


                {/* ==================================
                    INFORMACIÓN
                ================================== */}

                <div className="card border-0 shadow-sm mt-5">

                    <div className="card-body p-4">

                        <h4 className="fw-bold">

                            📌 Sobre el sistema

                        </h4>

                        <p className="text-muted mb-0">

                            Esta aplicación permite
                            consultar, registrar y
                            eliminar productos del menú
                            de la cafetería mediante una
                            API REST simulada con
                            JSON Server.

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}