import React from 'react'
import { useParams } from "react-router-dom";

const Product = () => {

    const { id } = useParams();

    switch (id) {
        case "1":
            return <h1>Product 1</h1>;

        case "2":
            return <h1>Product 2</h1>;

        default:
            return <h1>Default Product</h1>;
    }
}

export default Product;


