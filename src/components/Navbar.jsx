import { NavLink } from "react-router-dom";

export default function Navbar() {

    return (

        <nav className="navbar navbar-expand-lg navbar-dark app-navbar">

            <div className="container">

                {/* LOGO */}

                <NavLink
                    to="/"
                    className="navbar-brand"
                >

                    ☕ Café Institucional

                </NavLink>


                {/* BOTÓN RESPONSIVE */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMenu"
                    aria-controls="navbarMenu"
                    aria-expanded="false"
                    aria-label="Mostrar menú"
                >

                    <span className="navbar-toggler-icon"></span>

                </button>


                {/* MENÚ */}

                <div
                    className="collapse navbar-collapse"
                    id="navbarMenu"
                >

                    <div className="navbar-nav ms-auto">

                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `nav-link ${
                                    isActive
                                        ? "active fw-bold"
                                        : ""
                                }`
                            }
                        >

                            🏠 Inicio

                        </NavLink>


                        <NavLink
                            to="/productos"
                            className={({ isActive }) =>
                                `nav-link ${
                                    isActive
                                        ? "active fw-bold"
                                        : ""
                                }`
                            }
                        >

                            🍽️ Productos

                        </NavLink>

                    </div>

                </div>

            </div>

        </nav>

    );

}