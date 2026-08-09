import {
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Home from "./pages/Home";

import Products from "./pages/Products";


function App() {

    return (

        <Routes>


            {/* ==========================
                INICIO
            ========================== */}

            <Route
                path="/"
                element={<Home />}
            />


            {/* ==========================
                PRODUCTOS
            ========================== */}

            <Route
                path="/productos"
                element={<Products />}
            />


            {/* ==========================
                RUTA DESCONOCIDA
            ========================== */}

            <Route
                path="*"
                element={
                    <Navigate
                        to="/"
                        replace
                    />
                }
            />

        </Routes>

    );

}

export default App;