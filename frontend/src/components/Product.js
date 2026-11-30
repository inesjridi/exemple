import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import Rating from "./Rating";

const Product = ({ product }) => {
  return (
    <Card className="h-100">
      <Link to={`/product/${product._id}`}>
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.name}
          style={{ height: "220px", objectFit: "cover" }}
        />
      </Link>

      <Card.Body>
        <Card.Title>
          <Link to={`/product/${product._id}`} className="text-decoration-none">
            {product.name}
          </Link>
        </Card.Title>

        <Card.Text>{product.description}</Card.Text>

        <Card.Text>
          <strong>Brand:</strong> {product.brand}
        </Card.Text>

        <Card.Text>
          <strong>Category:</strong> {product.category}
        </Card.Text>

        <Card.Text as="div">
          <Rating
            value={product.rating}
            text={`${product.numReviews} reviews`}
          />
        </Card.Text>

        <Card.Text>
          <strong>Price: ${product.price}</strong>
        </Card.Text>

        <Card.Text>
          <strong>In stock:</strong> {product.countInStock}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Product;
