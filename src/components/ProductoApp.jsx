import styles from "./productoApp.module.css";

const productos = [
    {
        id: 1,
        nombre: "Laptop Pro 15",
        precio: 1299.99,
        categoria: "Electrónica",
        disponible: true,
        imagen: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop",
    },
    {
        id: 2,
        nombre: "Auriculares Bluetooth",
        precio: 89.99,
        categoria: "Accesorios",
        disponible: true,
        imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop",
    },
    {
        id: 3,
        nombre: "Teclado Mecánico RGB",
        precio: 149.99,
        categoria: "Periféricos",
        disponible: false,
        imagen: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=300&h=200&fit=crop",
    },
    {
        id: 4,
        nombre: "Monitor 4K 27\"",
        precio: 549.99,
        categoria: "Electrónica",
        disponible: true,
        imagen: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop",
    },
    {
        id: 5,
        nombre: "Silla Ergonómica",
        precio: 399.99,
        categoria: "Mobiliario",
        disponible: false,
        imagen: "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=300&h=200&fit=crop",
    },
    {
        id: 6,
        nombre: "Mouse Inalámbrico",
        precio: 49.99,
        categoria: "Periféricos",
        disponible: true,
        imagen: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop",
    },
];

function TarjetaProducto({ nombre, precio, categoria, disponible, imagen }) {
    return (
        <div className={`${styles.tarjeta} ${!disponible ? styles.agotado : ""}`}>
            <div className={styles.imagenWrapper}>
                <img src={imagen} alt={nombre} className={styles.imagen} />
                <span className={`${styles.badge} ${disponible ? styles.disponible : styles.noDisponible}`}>
                    {disponible ? "Disponible" : "Agotado"}
                </span>
            </div>
            <div className={styles.info}>
                <span className={styles.categoria}>{categoria}</span>
                <h3 className={styles.nombre}>{nombre}</h3>
                <p className={styles.precio}>${precio.toFixed(2)}</p>
                <button className={`${styles.boton} ${!disponible ? styles.botonDeshabilitado : ""}`} disabled={!disponible}>
                    {disponible ? "Agregar al carrito" : "Sin stock"}
                </button>
            </div>
        </div>
    );
}

function ProductoApp() {
    return (
        <div className={styles.contenedor}>
            <h1 className={styles.titulo}>🛍️ Catálogo de Productos</h1>
            <p className={styles.subtitulo}>{productos.length} productos encontrados</p>
            <div className={styles.grilla}>
                {productos.map((producto) => (
                    <TarjetaProducto
                        key={producto.id}
                        nombre={producto.nombre}
                        precio={producto.precio}
                        categoria={producto.categoria}
                        disponible={producto.disponible}
                        imagen={producto.imagen}
                    />
                ))}
            </div>
        </div>
    );
}

export default ProductoApp;
