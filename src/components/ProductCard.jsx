export default function ProductCard({
    product,
    onDelete,
    deleting
}) {

    return (

        <div className="col-12 col-md-6 col-lg-4 mb-4">

            <div className="card product-card h-100">

                <div className="card-body">

                    <span className="product-category">

                        {product.category}

                    </span>

                    <h5 className="product-name">

                        {product.name}

                    </h5>

                    <p className="product-description">

                        {product.description}

                    </p>

                    <div className="product-price">

                        ${Number(product.price).toLocaleString("es-CO")}

                    </div>

                </div>

                <div className="card-footer">

                    <button
                        type="button"
                        className="btn btn-danger w-100"
                        onClick={() => onDelete(product.id)}
                        disabled={deleting}
                    >

                        {deleting ? (

                            <>
                                <span
                                    className="spinner-border spinner-border-sm me-2"
                                    role="status"
                                />

                                Eliminando...

                            </>

                        ) : (

                            <>
                                🗑️ Eliminar
                            </>

                        )}

                    </button>

                </div>

            </div>

        </div>

    );
}